const STORAGE_KEY = "daily-ai-usage";
const RESERVATIONS_KEY = "daily-ai-reservations";
const MICRO_NEURONS_PER_NEURON = 1_000_000;

function positiveInteger(value, fallback, maximum) {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value !== "string" || !/^\d+$/u.test(value)) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 && parsed <= maximum ? parsed : null;
}

function warningThresholds(value) {
  if (value === undefined || value === null || value === "") return [50, 75, 90, 100];
  if (typeof value !== "string") return null;
  const values = value.split(",").map((part) => Number(part.trim()));
  if (
    !values.length ||
    values.some((part) => !Number.isInteger(part) || part < 1 || part > 100) ||
    new Set(values).size !== values.length
  ) return null;
  return values.sort((left, right) => left - right);
}

function todayUtc() {
  return new Date().toISOString().slice(0, 10);
}

function tomorrowUtc(day) {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, date + 1)).toISOString().slice(0, 10);
}

function yesterdayUtc(day) {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, date - 1)).toISOString().slice(0, 10);
}

function emptyDay(day) {
  return {
    day,
    usedMicroNeurons: 0,
    reservedMicroNeurons: 0,
    inferenceRequests: 0,
    deniedRequests: 0,
    conservativeAccountingRequests: 0,
    warnedThresholds: [],
    reservations: {},
    clients: {}
  };
}

function usageSummary(state, limitNeurons, perClientLimitNeurons, thresholds) {
  const used = state.usedMicroNeurons / MICRO_NEURONS_PER_NEURON;
  const reserved = state.reservedMicroNeurons / MICRO_NEURONS_PER_NEURON;
  return {
    day: state.day,
    resetsAt: `${tomorrowUtc(state.day)}T00:00:00Z`,
    limitNeurons,
    perClientLimitNeurons,
    usedNeurons: used,
    reservedNeurons: reserved,
    projectedNeurons: used + reserved,
    remainingNeurons: Math.max(0, limitNeurons - used - reserved),
    inferenceRequests: state.inferenceRequests,
    deniedRequests: state.deniedRequests,
    conservativeAccountingRequests: state.conservativeAccountingRequests,
    activeClients: Object.keys(state.clients || {}).length,
    averageNeuronsPerInference: state.inferenceRequests
      ? used / state.inferenceRequests
      : 0,
    warningThresholds: thresholds,
    accounting: !state.inferenceRequests
      ? "none"
      : state.conservativeAccountingRequests
        ? "reported-and-reserved"
        : "reported"
  };
}

export class ChatAiQuota {
  constructor(state, env) {
    this.state = state;
    this.env = env;
  }

  configuration() {
    const limitNeurons = positiveInteger(this.env.AI_DAILY_NEURON_LIMIT, 1000, 1_000_000_000);
    const perClientLimitNeurons = positiveInteger(
      this.env.AI_DAILY_NEURON_LIMIT_PER_IP,
      500,
      1_000_000_000
    );
    const thresholds = warningThresholds(this.env.AI_DAILY_WARNING_THRESHOLDS);
    if (!limitNeurons || !perClientLimitNeurons || !thresholds) {
      throw new Error("invalid_quota_configuration");
    }
    return { limitNeurons, perClientLimitNeurons, thresholds };
  }

  async currentDay(storage = this.state.storage) {
    const day = todayUtc();
    let state = await storage.get(STORAGE_KEY);
    if (!state || state.day !== day) {
      state = emptyDay(day);
      await storage.put(STORAGE_KEY, state);
    } else {
      state.clients ||= {};
      state.reservations ||= {};
    }
    return state;
  }

  async fetch(request) {
    if (request.method !== "POST") {
      return Response.json({ error: "method_not_allowed" }, { status: 405 });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "invalid_json" }, { status: 400 });
    }

    try {
      const { limitNeurons, perClientLimitNeurons, thresholds } = this.configuration();
      if (body?.action === "reserve") {
        return await this.reserve(body, limitNeurons, perClientLimitNeurons, thresholds);
      }
      if (body?.action === "release") {
        return await this.release(body, limitNeurons, perClientLimitNeurons, thresholds);
      }
      if (body?.action === "settle") {
        return await this.settle(body, limitNeurons, perClientLimitNeurons, thresholds);
      }
      if (body?.action === "stats") {
        const state = await this.state.storage.transaction((txn) => this.currentDay(txn));
        return Response.json(
          usageSummary(state, limitNeurons, perClientLimitNeurons, thresholds)
        );
      }
      return Response.json({ error: "invalid_action" }, { status: 400 });
    } catch {
      return Response.json({ error: "quota_unavailable" }, { status: 503 });
    }
  }

  async reserve(body, limitNeurons, perClientLimitNeurons, thresholds) {
    if (
      typeof body.reservationId !== "string" ||
      !/^[a-f0-9-]{36}$/iu.test(body.reservationId) ||
      typeof body.clientKey !== "string" ||
      !/^[a-f0-9]{64}$/iu.test(body.clientKey) ||
      !Number.isSafeInteger(body.estimateMicroNeurons) ||
      body.estimateMicroNeurons <= 0
    ) {
      return Response.json({ error: "invalid_reservation" }, { status: 400 });
    }

    const result = await this.state.storage.transaction(async (txn) => {
      const state = await this.currentDay(txn);
      const reservations = await txn.get(RESERVATIONS_KEY) || {};
      const today = todayUtc();
      const oldestRetainedDay = yesterdayUtc(today);
      for (const [id, reservation] of Object.entries(reservations)) {
        if (!reservation?.day || reservation.day < oldestRetainedDay) delete reservations[id];
      }
      if (Object.hasOwn(reservations, body.reservationId)) {
        return { status: 409, body: { error: "duplicate_reservation" } };
      }

      const client = state.clients[body.clientKey] || {
        usedMicroNeurons: 0,
        reservedMicroNeurons: 0
      };
      const projectedClient = client.usedMicroNeurons +
        client.reservedMicroNeurons + body.estimateMicroNeurons;
      const projected = state.usedMicroNeurons + state.reservedMicroNeurons +
        body.estimateMicroNeurons;
      if (projectedClient > perClientLimitNeurons * MICRO_NEURONS_PER_NEURON) {
        state.deniedRequests += 1;
        await txn.put(STORAGE_KEY, state);
        return {
          status: 429,
          body: {
            error: "client_quota_exceeded",
            warnings: [],
            usage: usageSummary(state, limitNeurons, perClientLimitNeurons, thresholds)
          }
        };
      }
      if (projected > limitNeurons * MICRO_NEURONS_PER_NEURON) {
        state.deniedRequests += 1;
        await txn.put(STORAGE_KEY, state);
        return {
          status: 429,
          body: {
            error: "daily_quota_exceeded",
            warnings: [],
            usage: usageSummary(state, limitNeurons, perClientLimitNeurons, thresholds)
          }
        };
      }

      const warningEvents = this.markWarnings(state, projected, limitNeurons, thresholds);
      state.reservedMicroNeurons += body.estimateMicroNeurons;
      client.reservedMicroNeurons += body.estimateMicroNeurons;
      state.clients[body.clientKey] = client;
      state.reservations[body.reservationId] = {
        estimateMicroNeurons: body.estimateMicroNeurons,
        clientKey: body.clientKey
      };
      reservations[body.reservationId] = { day: state.day };
      await txn.put(RESERVATIONS_KEY, reservations);
      await txn.put(STORAGE_KEY, state);
      return {
        status: 200,
        body: {
          reservedMicroNeurons: body.estimateMicroNeurons,
          warnings: warningEvents,
          usage: usageSummary(state, limitNeurons, perClientLimitNeurons, thresholds)
        }
      };
    });
    return Response.json(result.body, { status: result.status });
  }

  async settle(body, limitNeurons, perClientLimitNeurons, thresholds) {
    if (
      typeof body.reservationId !== "string" ||
      (body.actualMicroNeurons !== null &&
        (!Number.isSafeInteger(body.actualMicroNeurons) || body.actualMicroNeurons < 0))
    ) {
      return Response.json({ error: "invalid_settlement" }, { status: 400 });
    }

    const result = await this.state.storage.transaction(async (txn) => {
      const state = await this.currentDay(txn);
      const reservations = await txn.get(RESERVATIONS_KEY) || {};
      const reservationDay = reservations[body.reservationId]?.day;
      if (reservationDay && reservationDay !== state.day) {
        delete reservations[body.reservationId];
        await txn.put(RESERVATIONS_KEY, reservations);
        return {
          status: 200,
          body: {
            warnings: [],
            overLimit: false,
            usage: usageSummary(state, limitNeurons, perClientLimitNeurons, thresholds)
          }
        };
      }
      const reservation = state.reservations[body.reservationId];
      if (!reservation || !Number.isSafeInteger(reservation.estimateMicroNeurons)) {
        return { status: 404, body: { error: "reservation_not_found" } };
      }
      const client = state.clients[reservation.clientKey];
      if (!client) return { status: 503, body: { error: "quota_state_invalid" } };

      const reserved = reservation.estimateMicroNeurons;
      delete state.reservations[body.reservationId];
      delete reservations[body.reservationId];
      await txn.put(RESERVATIONS_KEY, reservations);
      state.reservedMicroNeurons -= reserved;
      client.reservedMicroNeurons -= reserved;
      if (body.actualMicroNeurons === null) {
        state.usedMicroNeurons += reserved;
        client.usedMicroNeurons += reserved;
        state.conservativeAccountingRequests += 1;
      } else {
        state.usedMicroNeurons += body.actualMicroNeurons;
        client.usedMicroNeurons += body.actualMicroNeurons;
      }
      state.inferenceRequests += 1;
      if (client.usedMicroNeurons === 0 && client.reservedMicroNeurons === 0) {
        delete state.clients[reservation.clientKey];
      }

      const warningEvents = this.markWarnings(
        state,
        state.usedMicroNeurons + state.reservedMicroNeurons,
        limitNeurons,
        thresholds
      );
      await txn.put(STORAGE_KEY, state);
      return {
        status: 200,
        body: {
          warnings: warningEvents,
          overLimit: state.usedMicroNeurons + state.reservedMicroNeurons >
            limitNeurons * MICRO_NEURONS_PER_NEURON,
          usage: usageSummary(state, limitNeurons, perClientLimitNeurons, thresholds)
        }
      };
    });
    return Response.json(result.body, { status: result.status });
  }

  async release(body, limitNeurons, perClientLimitNeurons, thresholds) {
    if (typeof body.reservationId !== "string") {
      return Response.json({ error: "invalid_reservation" }, { status: 400 });
    }
    const result = await this.state.storage.transaction(async (txn) => {
      const state = await this.currentDay(txn);
      const reservations = await txn.get(RESERVATIONS_KEY) || {};
      const reservationDay = reservations[body.reservationId]?.day;
      if (reservationDay && reservationDay !== state.day) {
        delete reservations[body.reservationId];
        await txn.put(RESERVATIONS_KEY, reservations);
        return {
          status: 200,
          body: {
            warnings: [],
            usage: usageSummary(state, limitNeurons, perClientLimitNeurons, thresholds)
          }
        };
      }
      const reservation = state.reservations[body.reservationId];
      if (!reservation || !Number.isSafeInteger(reservation.estimateMicroNeurons)) {
        return { status: 404, body: { error: "reservation_not_found" } };
      }
      const client = state.clients[reservation.clientKey];
      if (!client) return { status: 503, body: { error: "quota_state_invalid" } };

      delete state.reservations[body.reservationId];
      delete reservations[body.reservationId];
      await txn.put(RESERVATIONS_KEY, reservations);
      state.reservedMicroNeurons -= reservation.estimateMicroNeurons;
      client.reservedMicroNeurons -= reservation.estimateMicroNeurons;
      if (client.usedMicroNeurons === 0 && client.reservedMicroNeurons === 0) {
        delete state.clients[reservation.clientKey];
      }
      await txn.put(STORAGE_KEY, state);
      return {
        status: 200,
        body: {
          warnings: [],
          usage: usageSummary(state, limitNeurons, perClientLimitNeurons, thresholds)
        }
      };
    });
    return Response.json(result.body, { status: result.status });
  }

  markWarnings(state, projectedMicroNeurons, limitNeurons, thresholds) {
    const percentage = projectedMicroNeurons / (limitNeurons * MICRO_NEURONS_PER_NEURON) * 100;
    const events = [];
    for (const threshold of thresholds) {
      if (percentage >= threshold && !state.warnedThresholds.includes(threshold)) {
        state.warnedThresholds.push(threshold);
        events.push(threshold);
      }
    }
    return events;
  }
}
