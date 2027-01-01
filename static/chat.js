(() => {
  const copy = {
  en: {
    launch: "Let's talk",
    kicker: "Your friendly portfolio guide",
    title: "Explore Mr. Shah’s expertise",

    languageLabel: "Choose your language",
    languagePrompt: "Choose a response language, or ask your question below.",
    close: "Close conversation",

    welcome: "Welcome! I’m glad you’re here. I can help you explore Mr. Shah’s documented expertise, professional experience and projects.",

    suggestionsLabel: "A few things we can explore",
    inputLabel: "Your message",

    suggestionLabels: [
      "Automotive testing",
      "Leadership experience",
      "VW inverter project",
      "Python experience",
      "FastAPI experience",
      "AI experience"
    ],

    questions: [
      "Could you tell me about Mr. Shah's automotive testing experience?",
      "What leadership experience is documented for Mr. Shah?",
      "Could you walk me through the VW inverter project?",
      "What Python experience is documented for Mr. Shah?",
      "What FastAPI experience is documented for Mr. Shah?",
      "What AI experience is documented for Mr. Shah?"
    ],

    placeholder: "Feel free to ask me anything...",
    privacy: "No personal details needed. Just ask away!",

    send: "Send message",
    thinking: "Just a moment, let me look into that for you...",
    unavailable: "I'm sorry, I couldn't retrieve an answer just now. Please try again in a moment. I'd be happy to help once we're back on track.",
    rate: "Thank you for your patience! Please give me a moment before sending your next question.",
    quota: "The daily AI limit has been reached. Please try again after 00:00 UTC. Questions supported by local search are still available.",

    you: "You",
    assistant: "Mr. Shah’s assistant",

    cvEnOne: "English Résumé · One page PDF",
    cvEnFull: "English Résumé · Full PDF",
    cvDeOne: "Deutsches Résumé · Eine Seite PDF",
    cvDeFull: "Deutscher Lebenslauf · Vollständig PDF",
    cvArOne: "السيرة الإنجليزية · صفحة واحدة PDF",
    cvArFull: "السيرة الإنجليزية · كاملة PDF"
  },

  de: {
    launch: "Lassen Sie uns sprechen",
    kicker: "Ihr persönlicher Portfolio-Assistent",
    title: "Lernen Sie Herrn Shahs Kompetenzen kennen",

    languageLabel: "Antwortsprache",
    languagePrompt: "Wählen Sie eine Antwortsprache oder stellen Sie unten Ihre Frage.",
    close: "Gespräch schließen",

    welcome: "Herzlich willkommen! Schön, dass Sie hier sind. Ich unterstütze Sie gerne dabei, die dokumentierten Kompetenzen, Berufserfahrungen und Projekte von Herrn Shah kennenzulernen. Wählen Sie English, Deutsch oder العربية – oder fragen Sie direkt nach seiner Arbeit.",

    suggestionsLabel: "Das könnten wir gemeinsam entdecken",
    inputLabel: "Ihre Nachricht",

    suggestionLabels: [
      "Automotive-Tests",
      "Führungserfahrung",
      "VW-Inverterprojekt",
      "Python-Erfahrung",
      "FastAPI-Erfahrung",
      "KI-Erfahrung"
    ],

    questions: [
      "Welche Automotive-Testing-Erfahrung ist für Herrn Shah dokumentiert?",
      "Welche Führungserfahrung ist für Herrn Shah dokumentiert?",
      "Können Sie mir das VW-Inverterprojekt näher erläutern?",
      "Welche Python-Erfahrung ist für Herrn Shah dokumentiert?",
      "Welche FastAPI-Erfahrung ist für Herrn Shah dokumentiert?",
      "Welche KI-Erfahrung ist für Herrn Shah dokumentiert?"
    ],

    placeholder: "Fragen Sie mich gerne...",
    privacy: "Sie müssen keine persönlichen Angaben machen.",

    send: "Nachricht senden",
    thinking: "Einen kleinen Moment bitte, ich schaue gerne für Sie nach...",
    unavailable: "Es tut mir leid, momentan kann ich leider keine Antwort abrufen. Versuchen Sie es bitte gleich noch einmal. Ich helfe Ihnen gerne weiter.",
    rate: "Vielen Dank für Ihre Geduld! Bitte warten Sie einen kleinen Moment, bevor Sie Ihre nächste Frage senden.",
    quota: "Das tägliche KI-Limit ist erreicht. Bitte versuchen Sie es nach 00:00 UTC erneut. Fragen, die die lokale Suche unterstützt, sind weiterhin möglich.",

    you: "Sie",
    assistant: "Assistent von Herrn Shah",

    cvEnOne: "Englischer Lebenslauf · Eine Seite PDF",
    cvEnFull: "Englischer Lebenslauf · Vollständig PDF",
    cvDeOne: "Deutscher Lebenslauf · Eine Seite PDF",
    cvDeFull: "Deutscher Lebenslauf · Vollständig PDF",
    cvArOne: "Arabischer Lebenslauf · Eine Seite PDF",
    cvArFull: "Arabischer Lebenslauf · Vollständig PDF"
  },

  ar: {
    launch: "يسعدني التحدث معك",
    kicker: "مساعدك للتعرّف على الملف المهني",
    title: "تعرّف على خبرات السيد شاه",

    languageLabel: "لغة الإجابة",
    languagePrompt: "اختر لغة الإجابة، أو اكتب سؤالك أدناه.",
    close: "إغلاق المحادثة",

    welcome: "أهلاً وسهلاً بك! يسعدني وجودك هنا. يمكنني مساعدتك في استكشاف خبرات السيد شاه ومهاراته ومشاريعه الموثقة. اختر English أو Deutsch أو العربية، أو اسألني مباشرة عن خبراته المهنية.",

    suggestionsLabel: "مواضيع يمكننا استكشافها",
    inputLabel: "رسالتك",

    suggestionLabels: [
      "اختبارات السيارات",
      "الخبرة القيادية",
      "مشروع عاكس VW",
      "خبرة Python",
      "خبرة FastAPI",
      "خبرة الذكاء الاصطناعي"
    ],

    questions: [
      "ما خبرة السيد شاه الموثقة في اختبارات السيارات؟",
      "ما الخبرة القيادية الموثقة للسيد شاه؟",
      "هل يمكنك شرح مشروع عاكس فولكسفاغن لي؟",
      "ما خبرة السيد شاه الموثقة في Python؟",
      "ما خبرة السيد شاه الموثقة في FastAPI؟",
      "ما خبرة السيد شاه الموثقة في الذكاء الاصطناعي؟"
    ],

    placeholder: "تفضل، اسألني عما تريد...",
    privacy: "لا حاجة إلى تقديم أي بيانات شخصية.",

    send: "إرسال الرسالة",
    thinking: "لحظة من فضلك، دعني أبحث عن المعلومات المناسبة...",
    unavailable: "أعتذر، لم أتمكن من الحصول على إجابة في الوقت الحالي. يرجى المحاولة مرة أخرى بعد قليل، وسيسعدني مساعدتك.",
    rate: "شكراً لصبرك! يرجى الانتظار لحظة قصيرة قبل إرسال سؤالك التالي.",
    quota: "تم بلوغ الحد اليومي لاستخدام الذكاء الاصطناعي. يرجى المحاولة بعد الساعة 00:00 بالتوقيت العالمي. تظل الأسئلة التي تدعمها ميزة البحث المحلي متاحة.",

    you: "أنت",
    assistant: "مساعد السيد شاه",

    cvEnOne: "السيرة الإنجليزية · صفحة واحدة PDF",
    cvEnFull: "السيرة الإنجليزية · كاملة PDF",
    cvDeOne: "السيرة الألمانية · صفحة واحدة PDF",
    cvDeFull: "السيرة الألمانية · كاملة PDF",
    cvArOne: "السيرة العربية · صفحة واحدة PDF",
    cvArFull: "السيرة العربية · كاملة PDF"
  }
  };






  // const copy = {
  //   en: {
  //     launch: "Ask about my experience", kicker: "Recruiter assistant", title: "Explore the résumé",
  //     languageLabel: "Answer language", close: "Close chat", welcome: "Hello. Ask about documented experience, projects, skills or qualifications.",
  //     suggestionsLabel: "Suggested questions", inputLabel: "Your question",
  //     suggestionLabels: ["Automotive testing", "Team leadership", "VW inverter project"],
  //     questions: ["How much automotive test experience is documented?", "What leadership experience is described?", "Tell me about the VW inverter project."],
  //     placeholder: "Ask a question about the professional profile…", privacy: "No personal details needed.",
  //     send: "Ask", thinking: "Reviewing the résumé…", unavailable: "The assistant is temporarily unavailable. Please try again shortly.",
  //      rate: "Please wait a moment before sending another question.", you: "You", assistant: "Résumé assistant",
  //     cvEnOne: "One-page Résumé · PDF", cvEnFull: "Résumé (Full) · PDF",
  //     cvDeOne: "Einseitiges Résumé · PDF", cvDeFull: "Vollständiger Lebenslauf · PDF",
  //     cvArOne: "السيرة الذاتية من صفحة واحدة · PDF", cvArFull: "السيرة الذاتية الكاملة · PDF"
  //   },
  //   de: {
  //     launch: "Fragen zum Profil", kicker: "Recruiter-Assistent", title: "Lebenslauf erkunden",
  //     languageLabel: "Antwortsprache", close: "Chat schließen", welcome: "Guten Tag. Fragen Sie nach dokumentierter Berufserfahrung, Projekten, Kompetenzen oder Qualifikationen.",
  //     suggestionsLabel: "Fragenvorschläge", inputLabel: "Ihre Frage",
  //     suggestionLabels: ["Automotive-Tests", "Teamführung", "VW-Inverter"],
  //     questions: ["Welche Erfahrung im Automotive-Test ist dokumentiert?", "Welche Führungserfahrung wird beschrieben?", "Was umfasst das VW-Inverterprojekt?"],
  //     placeholder: "Frage zum beruflichen Profil eingeben…", privacy: "Keine persönlichen Angaben erforderlich.",
  //     send: "Fragen", thinking: "Lebenslauf wird geprüft…", unavailable: "Der Assistent ist momentan nicht erreichbar. Bitte versuchen Sie es später erneut.",
  //     rate: "Bitte warten Sie einen Moment, bevor Sie die nächste Frage senden.", you: "Sie", assistant: "Lebenslauf-Assistent",
  //     cvEnOne: "Einseitiges Résumé Englisch · PDF", cvEnFull: "Vollständiger Lebenslauf Englisch · PDF",
  //     cvDeOne: "Einseitiges Résumé Deutsch · PDF", cvDeFull: "Vollständiger Lebenslauf Deutsch · PDF",
  //     cvArOne: "السيرة الذاتية العربية من صفحة واحدة · PDF", cvArFull: "السيرة الذاتية العربية الكاملة · PDF"
  //   },
  //   ar: {
  //     launch: "اسأل عن الخبرة", kicker: "مساعد التوظيف", title: "استكشف السيرة الذاتية",
  //     languageLabel: "لغة الإجابة", close: "إغلاق المحادثة", welcome: "مرحباً. اسأل عن الخبرات أو المشاريع أو المهارات أو المؤهلات الموثقة.",
  //     suggestionsLabel: "أسئلة مقترحة", inputLabel: "سؤالك",
  //     suggestionLabels: ["اختبارات السيارات", "قيادة الفرق", "مشروع عاكس VW"],
  //     questions: ["ما الخبرة الموثقة في اختبارات أنظمة السيارات؟", "ما خبرة القيادة وإدارة الفرق المذكورة؟", "أخبرني عن مشروع عاكس فولكسفاغن."],
  //     placeholder: "اكتب سؤالاً عن الملف المهني…", privacy: "لا حاجة إلى تقديم بيانات شخصية.",
  //     send: "إرسال", thinking: "جارٍ مراجعة السيرة الذاتية…", unavailable: "المساعد غير متاح مؤقتاً. يرجى المحاولة لاحقاً.",
  //     rate: "يرجى الانتظار قليلاً قبل إرسال سؤال آخر.", you: "أنت", assistant: "مساعد السيرة الذاتية",
  //     cvEnOne: "السيرة الإنجليزية من صفحة واحدة · PDF", cvEnFull: "السيرة الإنجليزية الكاملة · PDF",
  //     cvDeOne: "السيرة الألمانية من صفحة واحدة · PDF", cvDeFull: "السيرة الألمانية الكاملة · PDF",
  //     cvArOne: "السيرة الذاتية العربية من صفحة واحدة · PDF", cvArFull: "السيرة الذاتية العربية الكاملة · PDF"
  //   }
  // };
  const widget = document.querySelector(".recruiter-chat");
  if (!widget) return;

  const launcher = widget.querySelector(".chat-launcher");
  const talkPointer = widget.querySelector(".chat-talk-pointer");
  const panel = widget.querySelector(".chat-panel");
  const closeButton = widget.querySelector(".chat-close");
  const languageSelect = widget.querySelector("#chat-language");
  const transcript = widget.querySelector(".chat-transcript");
  const form = widget.querySelector(".chat-form");
  const questionInput = widget.querySelector("#chat-question");
  const sendButton = widget.querySelector(".chat-send");
  let turnstileConfigPromise;
  let turnstileScriptPromise;
  let turnstileWidgetId = null;
  let turnstilePending = null;
  let uiLanguage = copy[widget.dataset.language]
    ? widget.dataset.language
    : (copy[document.documentElement.lang] ? document.documentElement.lang : "en");
  let responseLanguage = "auto";
  let busy = false;


  const conversationHistory = [];
  const MAX_HISTORY_MESSAGES = 10;

  function rememberMessage(role, content) {
    conversationHistory.push({ role, content });

    while (conversationHistory.length > MAX_HISTORY_MESSAGES) {
      conversationHistory.shift();
    }
  }









  function text(element, value) { element.textContent = value; }

  function resizeLanguageSelect() {
    const option = languageSelect.selectedOptions[0];
    if (!option) return;

    const style = window.getComputedStyle(languageSelect);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;

    context.font = style.font;
    const textWidth = context.measureText(option.textContent || "").width;
    const inlinePadding = parseFloat(style.paddingInlineStart) + parseFloat(style.paddingInlineEnd);
    const inlineBorder = parseFloat(style.borderInlineStartWidth) + parseFloat(style.borderInlineEndWidth);
    const indicatorSpace = parseFloat(style.fontSize) * 1.8;
    languageSelect.style.width = `${Math.ceil(textWidth + inlinePadding + inlineBorder + indicatorSpace)}px`;
  }

  function applyLanguage(next) {
    const configuredLanguages = new Set([...languageSelect.options].map((option) => option.value));
    responseLanguage = configuredLanguages.has(next) ? next : "auto";
    if (copy[responseLanguage]) uiLanguage = responseLanguage;
    widget.dataset.language = uiLanguage;
    widget.lang = uiLanguage;
    languageSelect.value = responseLanguage;
    resizeLanguageSelect();
    widget.dir = uiLanguage === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = document.documentElement.lang || uiLanguage;
    widget.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (copy[uiLanguage][key]) text(element, copy[uiLanguage][key]);
    });
    widget.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.placeholder = copy[uiLanguage][element.dataset.i18nPlaceholder] || "";
    });
    widget.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", copy[uiLanguage][element.dataset.i18nAria] || "");
    });
    widget.querySelectorAll("[data-question]").forEach((button, index) => {
      button.textContent = copy[uiLanguage].suggestionLabels[index];
    });
    const cvKeys = [
      ["en-one", "cvEnOne"], ["en-full", "cvEnFull"],
      ["de-one", "cvDeOne"], ["de-full", "cvDeFull"],
      ["ar-one", "cvArOne"], ["ar-full", "cvArFull"]
    ];
    for (const [selector, key] of cvKeys) {
      const link = widget.querySelector(`[data-cv="${selector}"]`);
      if (link) link.textContent = copy[uiLanguage][key];
    }
    languageSelect.setAttribute("aria-label", copy[uiLanguage].languageLabel);
  }

  function openPanel() {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    questionInput.focus();
    syncChatViewport();
  }
  function closePanel() {
    panel.hidden = true;
    panel.classList.remove("keyboard-open");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  function syncChatViewport() {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const keyboardInset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
    widget.style.setProperty("--chat-viewport-height", `${window.innerHeight}px`);
    widget.style.setProperty("--chat-viewport-bottom", `${keyboardInset}px`);
    panel.classList.toggle("keyboard-open", !panel.hidden && document.activeElement === questionInput && keyboardInset > 120);
  }

  function addMessage(who, message, links = []) {
    const article = document.createElement("article");
    article.className = `chat-message chat-message-${who}`;
    const label = document.createElement("strong");
    label.textContent = who === "user" ? copy[uiLanguage].you : copy[uiLanguage].assistant;
    const content = document.createElement("p");
    content.textContent = message;
    article.append(label, content);
    if (links.length) {
      const list = document.createElement("div");
      list.className = "chat-answer-links";
      for (const item of links) {
        if (typeof item.href !== "string" || !item.href.startsWith("/") || item.href.startsWith("//")) continue;
        const anchor = document.createElement("a");
        anchor.href = item.href;
        anchor.textContent = item.label;
        list.append(anchor);
      }
      article.append(list);
    }
    transcript.append(article);
    transcript.scrollTop = transcript.scrollHeight;
  }

  async function getTurnstileConfig() {
    if (!turnstileConfigPromise) {
      turnstileConfigPromise = fetch("/api/chat/config", { cache: "no-store" })
        .then(async (response) => {
          if (!response.ok) throw new Error("chat_config_unavailable");
          return response.json();
        });
    }
    return turnstileConfigPromise;
  }

  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve();
    if (!turnstileScriptPromise) {
      turnstileScriptPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.onload = () => window.turnstile ? resolve() : reject(new Error("turnstile_unavailable"));
        script.onerror = () => reject(new Error("turnstile_unavailable"));
        document.head.append(script);
      });
    }
    return turnstileScriptPromise;
  }

  async function getTurnstileToken() {
    const config = await getTurnstileConfig();
    if (!config.turnstileEnabled || !config.turnstileSiteKey) {
      throw new Error("turnstile_not_configured");
    }
    await loadTurnstile();
    let container = form.querySelector(".chat-turnstile");
    if (!container) {
      container = document.createElement("div");
      container.className = "chat-turnstile";
      container.setAttribute("aria-hidden", "true");
      form.prepend(container);
    }
    if (turnstileWidgetId === null) {
      turnstileWidgetId = window.turnstile.render(container, {
        sitekey: config.turnstileSiteKey,
        action: "chat",
        size: "invisible",
        callback: (token) => turnstilePending?.resolve(token),
        "error-callback": () => turnstilePending?.reject(new Error("turnstile_failed")),
        "expired-callback": () => turnstilePending?.reject(new Error("turnstile_expired")),
        "timeout-callback": () => turnstilePending?.reject(new Error("turnstile_timeout"))
      });
    }
    return new Promise((resolve, reject) => {
      turnstilePending = { resolve, reject };
      window.turnstile.reset(turnstileWidgetId);
      window.turnstile.execute(turnstileWidgetId);
    }).finally(() => {
      turnstilePending = null;
    });
  }

  async function ask(question) {
    const value = question.trim();
    if (!value || busy) return;
    busy = true;
    sendButton.disabled = true;
    addMessage("user", value);
    rememberMessage("user", value);
    const thinking = document.createElement("p");
    thinking.className = "chat-thinking";
    thinking.textContent = copy[uiLanguage].thinking;
    transcript.append(thinking);
    transcript.scrollTop = transcript.scrollHeight;
    try {
      const requestBody = {
        language: responseLanguage,
        question: value,
        history: conversationHistory.slice(0, -1)
      };
      const sendRequest = (body) => fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body)
      });
      let response = await sendRequest(requestBody);
      let payload = await response.json();
      if (payload.error === "ai_verification_required") {
        const turnstileToken = await getTurnstileToken();
        response = await sendRequest({ ...requestBody, turnstileToken });
        payload = await response.json();
      }
      thinking.remove();
      if (!response.ok) {
        const message = payload.error === "ai_daily_quota_exceeded"
          ? copy[uiLanguage].quota
          : response.status === 429
            ? copy[uiLanguage].rate
            : copy[uiLanguage].unavailable;
        addMessage("assistant", message);
      } else {
        addMessage("assistant", payload.answer, payload.links || []);

        rememberMessage("assistant", payload.answer);



      }
    } catch {
      thinking.remove();
      addMessage("assistant", copy[uiLanguage].unavailable);
    } finally {
      busy = false;
      sendButton.disabled = false;
      questionInput.focus();
    }
  }

  function hideTalkPointer() {
    if (talkPointer) talkPointer.hidden = true;
  }

  launcher.addEventListener("click", () => {
    if (widget.dataset.pointerHideAfterClick === "true") hideTalkPointer();
    panel.hidden ? openPanel() : closePanel();
  });
  talkPointer?.querySelector(".chat-talk-pointer-dismiss")?.addEventListener("click", hideTalkPointer);
  closeButton.addEventListener("click", closePanel);
  languageSelect.addEventListener("change", () => applyLanguage(languageSelect.value));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (busy || !questionInput.value.trim()) return;
    const value = questionInput.value;
    questionInput.value = "";
    ask(value);
  });
  questionInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      if (!busy) form.requestSubmit();
    }
  });
  questionInput.addEventListener("blur", () => requestAnimationFrame(syncChatViewport));
  window.visualViewport?.addEventListener("resize", syncChatViewport);
  window.visualViewport?.addEventListener("scroll", syncChatViewport);
  window.addEventListener("resize", syncChatViewport);
  widget.querySelectorAll("[data-question]").forEach((button, index) => {
    button.addEventListener("click", () => ask(copy[uiLanguage].questions[index]));
  });
  widget.querySelectorAll("[data-language-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.languageChoice);
      questionInput.focus();
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) closePanel();
  });
  applyLanguage("auto");
  if (widget.dataset.openOnLoad === "true") {
    panel.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    syncChatViewport();
  }
})();
