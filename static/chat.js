(() => {
  const copy = {
  en: {
    launch: "Let's talk",
    kicker: "Your friendly portfolio guide",
    title: "Get to know my work",

    languageLabel: "Choose your language",
    close: "Close conversation",

    welcome: "Hello and welcome! It's lovely to have you here. I'm Tajammul's virtual assistant, and I'd be delighted to help you explore his professional journey, experience, projects and skills. What would you like to know?",

    suggestionsLabel: "A few things we can explore",
    inputLabel: "Your message",

    suggestionLabels: [
      "Automotive testing",
      "Team leadership",
      "VW inverter project"
    ],

    questions: [
      "Could you tell me about Tajammul's automotive testing experience?",
      "I'd like to know more about his leadership experience.",
      "Could you walk me through the VW inverter project?"
    ],

    placeholder: "Feel free to ask me anything...",
    privacy: "No personal details needed. Just ask away!",

    send: "Send message",
    thinking: "Just a moment, let me look into that for you...",
    unavailable: "I'm sorry, I couldn't retrieve an answer just now. Please try again in a moment. I'd be happy to help once we're back on track.",
    rate: "Thank you for your patience! Please give me a moment before sending your next question.",

    you: "You",
    assistant: "Tajammul's assistant",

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
    title: "Lernen Sie meine Arbeit kennen",

    languageLabel: "Antwortsprache",
    close: "Gespräch schließen",

    welcome: "Herzlich willkommen! Schön, dass Sie hier sind. Ich bin Tajammuls virtueller Assistent und freue mich darauf, Ihnen einen Einblick in seinen beruflichen Werdegang, seine Erfahrungen, Projekte und Kompetenzen zu geben. Was möchten Sie gerne erfahren?",

    suggestionsLabel: "Das könnten wir gemeinsam entdecken",
    inputLabel: "Ihre Nachricht",

    suggestionLabels: [
      "Automotive-Tests",
      "Teamführung",
      "VW-Inverterprojekt"
    ],

    questions: [
      "Können Sie mir mehr über Tajammuls Erfahrung im Automotive-Testing erzählen?",
      "Ich würde gerne mehr über seine Führungserfahrung erfahren.",
      "Können Sie mir das VW-Inverterprojekt näher erläutern?"
    ],

    placeholder: "Fragen Sie mich gerne...",
    privacy: "Sie müssen keine persönlichen Angaben machen.",

    send: "Nachricht senden",
    thinking: "Einen kleinen Moment bitte, ich schaue gerne für Sie nach...",
    unavailable: "Es tut mir leid, momentan kann ich leider keine Antwort abrufen. Versuchen Sie es bitte gleich noch einmal. Ich helfe Ihnen gerne weiter.",
    rate: "Vielen Dank für Ihre Geduld! Bitte warten Sie einen kleinen Moment, bevor Sie Ihre nächste Frage senden.",

    you: "Sie",
    assistant: "Tajammuls Assistent",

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
    title: "تعرّف على أعمالي",

    languageLabel: "لغة الإجابة",
    close: "إغلاق المحادثة",

    welcome: "أهلاً وسهلاً بك! يسعدني وجودك هنا. أنا المساعد الافتراضي لتجمّل، ويسرّني أن أساعدك في التعرّف على مسيرته المهنية وخبراته ومشاريعه ومهاراته. ما الذي تود معرفته؟",

    suggestionsLabel: "مواضيع يمكننا استكشافها",
    inputLabel: "رسالتك",

    suggestionLabels: [
      "اختبارات السيارات",
      "قيادة الفرق",
      "مشروع عاكس VW"
    ],

    questions: [
      "هل يمكنك أن تخبرني المزيد عن خبرة تجمّل في اختبارات السيارات؟",
      "أود معرفة المزيد عن خبرته في قيادة الفرق.",
      "هل يمكنك شرح مشروع عاكس فولكسفاغن لي؟"
    ],

    placeholder: "تفضل، اسألني عما تريد...",
    privacy: "لا حاجة إلى تقديم أي بيانات شخصية.",

    send: "إرسال الرسالة",
    thinking: "لحظة من فضلك، دعني أبحث عن المعلومات المناسبة...",
    unavailable: "أعتذر، لم أتمكن من الحصول على إجابة في الوقت الحالي. يرجى المحاولة مرة أخرى بعد قليل، وسيسعدني مساعدتك.",
    rate: "شكراً لصبرك! يرجى الانتظار لحظة قصيرة قبل إرسال سؤالك التالي.",

    you: "أنت",
    assistant: "مساعد تجمّل",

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
  const panel = widget.querySelector(".chat-panel");
  const closeButton = widget.querySelector(".chat-close");
  const languageSelect = widget.querySelector("#chat-language");
  const transcript = widget.querySelector(".chat-transcript");
  const form = widget.querySelector(".chat-form");
  const questionInput = widget.querySelector("#chat-question");
  const sendButton = widget.querySelector(".chat-send");
  //let language = widget.dataset.language || document.documentElement.lang || "en";
  let language =
  widget.dataset.language ||
  document.documentElement.lang ||
  "auto";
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
