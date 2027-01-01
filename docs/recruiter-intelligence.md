# Recruiter intent and evidence model

## Runtime flow

`POST /api/chat` validates the request, optionally carries user-authored context
for a short follow-up, loads the generated canonical résumé, and calls the
deterministic search pipeline in `functions/search.js`.

1. For `language: "auto"`, English, German, Arabic, Mandarin, Cantonese, French,
   Spanish, Russian, Urdu, and Hindi are detected locally. The seven additional
   languages use explicit local patterns for common recruiter intents; unrecognized
   questions receive a localized no-match response instead of invoking AI.
   Cantonese and Mandarin can be ambiguous in writing, so callers can explicitly
   select `yue` when needed. Other languages use Workers AI to detect and
   translate the query for evidence search.
2. Match configured English, German, and Arabic concepts, technology aliases,
   and known résumé entities after normalization.
3. Apply specific intent rules before broad search fallbacks. The primary intent
   remains in `intent`; `intents` and `intentCategories` preserve independent
   parts of a question. Explicit conjunctions are answered as separate clauses
   when that can be done safely.
4. Rank canonical records with BM25 and return evidence IDs, source references,
   and same-origin links. Structured calculations use canonical dates and IDs.
5. For answers in languages beyond English, German, and Arabic, translate only
   the deterministic answer produced from canonical evidence. Workers AI does
   not choose evidence, supply candidate facts, or calculate résumé data.

English, German, and Arabic responses are deterministic. Mandarin, Cantonese,
French, Spanish, Russian, Urdu, and Hindi also have deterministic local
detection and answer paths for the defined question patterns; no-match responses
remain local as well. Project overviews for those seven languages are identified
as English source text rather than machine-translated. Other languages require
Workers AI for detection and/or translation. If detection or answer translation
fails, the API returns `503` instead of returning an answer in the wrong
language. Workers AI never supplies candidate evidence or calculates résumé
facts.

The classifier is rule-based, not a trained machine-learning or embedding
classifier. `confidence` is a heuristic rule score and `confidenceBand` uses
the configured cutoffs: high at 0.85 or above, medium from 0.65 to below 0.85,
and low below 0.65. These values are not calibrated probabilities.

## Intent registry

`functions/intent-registry.js` defines registry version `1.0.0` and 217
distinct intent identifiers in 11 categories:

- Employment
- Technical skills
- Leadership and behavioral
- Education and qualifications
- Projects and achievements
- Industry applicability
- Career development
- Candidate comparison
- Recruitment suitability
- Compensation and availability
- Other recruiter questions

Each registry entry has an ID, display name, category, description, positive
and contrast examples, required/optional entities, related intents, exclusion
rules, priority, and version. The catalog is extensible and is not a hard
maximum. A registry entry is taxonomy metadata, not a claim that every entry
already has an independent response algorithm. Distinct runtime handling is
implemented for the high-risk employment distinctions, core documented skill
queries, leadership distinctions, common qualification/project searches, and
cross-industry applicability; remaining labels are available for incremental
classifier and answer coverage.

When extending the runtime, add paired examples for the target intent and its
nearest confusing intents to `tests/fixtures/intent-evaluation.json`. Increment
`INTENT_REGISTRY_VERSION` when registry meaning or serialized API semantics
change. Keep candidate facts in the canonical résumé source; do not add them to
the registry or examples.

## Entity model and evidence safeguards

The response `entities` object extracts mentioned candidate names, companies,
job titles, technologies and canonical skill IDs, industries, dates, durations,
experience-level terms, projects, certifications, and leadership
responsibilities. Entity output reports question matches; it does not assert
that a candidate possesses every named entity.

Current employment is returned only when a canonical record explicitly has a
current marker or a present/ongoing period. A latest dated position is not
silently relabeled as current. Previous-employer lookup requires an explicitly
current record. Total professional duration merges overlapping dated
employment intervals to avoid double-counting; future-dated interval endpoints
are capped at the current month, and the answer does not infer current
employment from that calculation.

Skill mentions, project associations, proficiency, duration, and production
deployment are separate claims. A listed skill does not establish a proficiency
level, years of use, professional use, or a production deployment. If a source
does not contain the requested detail, the answer states that it is
undocumented.

Short follow-ups may inherit named entities from recent user messages only.
Assistant-authored history is not used as candidate evidence. `contextUsed`
reports when a prior user turn supplied a reference. History is bounded and
sanitized by the API handler.

## Cross-industry applicability

Industry applicability is an evidence-based transferability assessment, not a
claim of past employment. The answer lists résumé skills and related projects,
labels potential applications and roles as possibilities, and explicitly
states when the résumé does not document work in that industry. The current
heuristics suggest quality, verification, testing, automation, embedded
systems, and security-related roles when mapped skills support them; they do
not recommend clinical work or assert domain qualifications.

No numerical suitability score or definitive skills gap is returned without a
job description and its requirements. This avoids inventing a score that the
available evidence cannot justify. The qualitative evidence overlap is not a
hiring recommendation.

## Evaluation and limits

The reviewed regression fixture is
`tests/fixtures/intent-evaluation.json`. Run:

```powershell
npm run evaluate:intents
npm test
```

The evaluator reports single-label accuracy, per-intent precision/recall/F1,
macro- and weighted-F1, a confusion matrix, multi-label exact match and
micro-F1, entity extraction precision/recall/F1, out-of-scope accuracy, and
contextual follow-up accuracy. The fixture is a small curated regression set,
not a representative or held-out benchmark; its scores must not be presented
as production accuracy or generalization evidence. Production user questions
are not stored as training data. Classification improvements should be
reviewed and added as explicit, privacy-safe regression examples.

The authoritative API contract is `postman/specs/chat-api.yaml`; the generated
v3 collection is under `postman/collections/Recruiter Chat API/`. Its request
assertions check the response structure and evidence/link shapes. The local
environment file targets `127.0.0.1` only:

```powershell
npm run build
npx wrangler dev --ip 127.0.0.1 --port 8765
postman request "postman/collections/Recruiter Chat API/Answer a recruiter question from canonical résumé evidence.request.yaml" -e "postman/environments/Local Resume Site.environment.yaml"
```

The local Postman run checks a local Worker only; it does not verify a deployed
Cloudflare service or Workers AI availability.
