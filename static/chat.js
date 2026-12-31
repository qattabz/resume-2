(() => {
  const copy = {
    en: {
      launch: "Ask about my experience", kicker: "Recruiter assistant", title: "Explore the résumé",
      languageLabel: "Answer language", close: "Close chat", welcome: "Hello. Ask about documented experience, projects, skills or qualifications.",
      suggestionsLabel: "Suggested questions", inputLabel: "Your question",
      suggestionLabels: ["Automotive testing", "Team leadership", "VW inverter project"],
      questions: ["How much automotive test experience is documented?", "What leadership experience is described?", "Tell me about the VW inverter project."],
      placeholder: "Ask a question about the professional profile…", privacy: "No personal details needed.",
      send: "Ask", thinking: "Reviewing the résumé…", unavailable: "The assistant is temporarily unavailable. Please try again shortly.",
      rate: "Please wait a moment before sending another question.", you: "You", assistant: "Résumé assistant",
      cvEnOne: "One-page Résumé · PDF", cvEnFull: "Résumé (Full) · PDF",
      cvDeOne: "Einseitiges Résumé · PDF", cvDeFull: "Vollständiger Lebenslauf · PDF",
      cvArOne: "السيرة الذاتية من صفحة واحدة · PDF", cvArFull: "السيرة الذاتية الكاملة · PDF"
    },
    de: {
      launch: "Fragen zum Profil", kicker: "Recruiter-Assistent", title: "Lebenslauf erkunden",
      languageLabel: "Antwortsprache", close: "Chat schließen", welcome: "Guten Tag. Fragen Sie nach dokumentierter Berufserfahrung, Projekten, Kompetenzen oder Qualifikationen.",
      suggestionsLabel: "Fragenvorschläge", inputLabel: "Ihre Frage",
      suggestionLabels: ["Automotive-Tests", "Teamführung", "VW-Inverter"],
      questions: ["Welche Erfahrung im Automotive-Test ist dokumentiert?", "Welche Führungserfahrung wird beschrieben?", "Was umfasst das VW-Inverterprojekt?"],
      placeholder: "Frage zum beruflichen Profil eingeben…", privacy: "Keine persönlichen Angaben erforderlich.",
      send: "Fragen", thinking: "Lebenslauf wird geprüft…", unavailable: "Der Assistent ist momentan nicht erreichbar. Bitte versuchen Sie es später erneut.",
      rate: "Bitte warten Sie einen Moment, bevor Sie die nächste Frage senden.", you: "Sie", assistant: "Lebenslauf-Assistent",
      cvEnOne: "Einseitiges Résumé Englisch · PDF", cvEnFull: "Vollständiger Lebenslauf Englisch · PDF",
      cvDeOne: "Einseitiges Résumé Deutsch · PDF", cvDeFull: "Vollständiger Lebenslauf Deutsch · PDF",
      cvArOne: "السيرة الذاتية العربية من صفحة واحدة · PDF", cvArFull: "السيرة الذاتية العربية الكاملة · PDF"
    },
    ar: {
      launch: "اسأل عن الخبرة", kicker: "مساعد التوظيف", title: "استكشف السيرة الذاتية",
      languageLabel: "لغة الإجابة", close: "إغلاق المحادثة", welcome: "مرحباً. اسأل عن الخبرات أو المشاريع أو المهارات أو المؤهلات الموثقة.",
      suggestionsLabel: "أسئلة مقترحة", inputLabel: "سؤالك",
      suggestionLabels: ["اختبارات السيارات", "قيادة الفرق", "مشروع عاكس VW"],
      questions: ["ما الخبرة الموثقة في اختبارات أنظمة السيارات؟", "ما خبرة القيادة وإدارة الفرق المذكورة؟", "أخبرني عن مشروع عاكس فولكسفاغن."],
      placeholder: "اكتب سؤالاً عن الملف المهني…", privacy: "لا حاجة إلى تقديم بيانات شخصية.",
      send: "إرسال", thinking: "جارٍ مراجعة السيرة الذاتية…", unavailable: "المساعد غير متاح مؤقتاً. يرجى المحاولة لاحقاً.",
      rate: "يرجى الانتظار قليلاً قبل إرسال سؤال آخر.", you: "أنت", assistant: "مساعد السيرة الذاتية",
      cvEnOne: "السيرة الإنجليزية من صفحة واحدة · PDF", cvEnFull: "السيرة الإنجليزية الكاملة · PDF",
      cvDeOne: "السيرة الألمانية من صفحة واحدة · PDF", cvDeFull: "السيرة الألمانية الكاملة · PDF",
      cvArOne: "السيرة الذاتية العربية من صفحة واحدة · PDF", cvArFull: "السيرة الذاتية العربية الكاملة · PDF"
    }
  };
  const widget = document.querySelector(".recruiter-chat");
  if (!widget) return;

  const launcher = widget.querySelector(".chat-launcher");
  const panel = widget.querySelector(".chat-panel");
  const closeButton = widget.querySelector(".chat-close");
  const languageSelect = widget.querySelector("#chat-language");
  const transcript = widget.querySelector(".chat-transcript");
  const form = widget.querySelector(".chat-form");
  const questionInput = widget.querySelector("#chat-question");
  const sendButton = widget.querySelector(".chat-send");
  let language = widget.dataset.language || document.documentElement.lang || "en";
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

  function applyLanguage(next) {
    language = copy[next] ? next : "en";
    widget.dataset.language = language;
    languageSelect.value = language;
    widget.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = document.documentElement.lang || language;
    widget.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (copy[language][key]) text(element, copy[language][key]);
    });
    widget.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.placeholder = copy[language][element.dataset.i18nPlaceholder] || "";
    });
    widget.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", copy[language][element.dataset.i18nAria] || "");
    });
    widget.querySelectorAll("[data-question]").forEach((button) => {
      button.textContent = copy[language].suggestionLabels[["experience", "leadership", "project"].indexOf(button.dataset.question)];
    });
    const cvKeys = [
      ["en-one", "cvEnOne"], ["en-full", "cvEnFull"],
      ["de-one", "cvDeOne"], ["de-full", "cvDeFull"],
      ["ar-one", "cvArOne"], ["ar-full", "cvArFull"]
    ];
    for (const [selector, key] of cvKeys) {
      const link = widget.querySelector(`[data-cv="${selector}"]`);
      if (link) link.textContent = copy[language][key];
    }
    languageSelect.setAttribute("aria-label", copy[language].languageLabel);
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
    label.textContent = who === "user" ? copy[language].you : copy[language].assistant;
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

  async function ask(question) {
    const value = question.trim();
    if (!value || busy) return;
    busy = true;
    sendButton.disabled = true;
    addMessage("user", value);
    rememberMessage("user", value);
    const thinking = document.createElement("p");
    thinking.className = "chat-thinking";
    thinking.textContent = copy[language].thinking;
    transcript.append(thinking);
    transcript.scrollTop = transcript.scrollHeight;
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        //body: JSON.stringify({ language, question: value })
        body: JSON.stringify({
        language,
        question: value,
        history: conversationHistory.slice(0, -1)})
      });
      const payload = await response.json();
      thinking.remove();
      if (!response.ok) {
        addMessage("assistant", response.status === 429 ? copy[language].rate : copy[language].unavailable);
      } else {
        addMessage("assistant", payload.answer, payload.links || []);

        rememberMessage("assistant", payload.answer);



      }
    } catch {
      thinking.remove();
      addMessage("assistant", copy[language].unavailable);
    } finally {
      busy = false;
      sendButton.disabled = false;
      questionInput.focus();
    }
  }

  launcher.addEventListener("click", () => panel.hidden ? openPanel() : closePanel());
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
    button.addEventListener("click", () => ask(copy[language].questions[index]));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) closePanel();
  });
  applyLanguage(language);
})();
