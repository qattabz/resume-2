const LANGUAGE_NAMES = {
  zh: "Mandarin Chinese",
  yue: "Cantonese",
  fr: "French",
  es: "Spanish",
  ru: "Russian",
  ur: "Urdu",
  hi: "Hindi"
};

const ANSWERS = {
  zh: {
    noMatch: "我可以用中文确定性地检索简历资料，但未能识别这个问题类型。请尝试询问工作经历、项目、技能、教育或证书。",
    first: ({ role, company, period }) => `简历中最早记录的职位是${company}的${role}（${period}）。`,
    latest: ({ role, company, period }) => `简历中最近记录的职位是${company}的${role}（${period}）。`,
    history: (rows) => `简历记录的工作经历：\n${rows.join("\n")}`,
    progression: (rows) => `按时间排列的简历职位记录（仅列出有记录的职位，不推断晋升）：\n${rows.join("\n")}`,
    countProjects: (count) => `简历记录了 ${count} 个项目。`,
    countAi: (count) => `有 ${count} 个已记录项目提及人工智能、机器学习或生成式人工智能。`,
    education: (rows) => `已记录的教育经历：\n${rows.join("\n")}`,
    certifications: (rows) => `已记录的证书：\n${rows.join("\n")}`,
    proficiency: (names) => `简历列出了这些技能：${names.join("、")}。简历未说明其熟练程度或具体使用年限。`,
    projects: (names) => `与问题相关的已记录项目：\n${names.join("\n")}`,
    start: (rows) => `简历记录的入职日期：\n${rows.join("\n")}`,
    notDocumented: "未记录",
    leadership: (rows) => `简历中记录的领导力相关资料：\n${rows.join("\n")}`,
    projectDetails: ({ title, overview }) => `项目：${title}。以下项目概述保留简历原文（英文）：${overview}`,
    aerospace: (skills) => `简历记录的技能包括：${skills.join("、")}。这些技能可能适用于航空航天领域的软件验证或测试工作；简历没有记录航空航天行业任职经历，也不能据此推断行业资质。`,
    profileLink: "查看职业档案",
    resumeLink: "单页简历（英文 PDF）"
  },
  yue: {
    noMatch: "我可以用廣東話確定性地查閱履歷資料，但未能辨認呢類問題。請試問工作經驗、項目、技能、教育或證書。",
    first: ({ role, company, period }) => `履歷中最早記錄嘅職位係 ${company} 嘅 ${role}（${period}）。`,
    latest: ({ role, company, period }) => `履歷中最近記錄嘅職位係 ${company} 嘅 ${role}（${period}）。`,
    history: (rows) => `履歷記錄嘅工作經驗：\n${rows.join("\n")}`,
    progression: (rows) => `按時間排列嘅履歷職位（只列有記錄嘅職位，唔推斷升職）：\n${rows.join("\n")}`,
    countProjects: (count) => `履歷記錄咗 ${count} 個項目。`,
    countAi: (count) => `有 ${count} 個已記錄項目提及人工智能、機器學習或生成式人工智能。`,
    education: (rows) => `已記錄嘅教育經歷：\n${rows.join("\n")}`,
    certifications: (rows) => `已記錄嘅證書：\n${rows.join("\n")}`,
    proficiency: (names) => `履歷列出以下技能：${names.join("、")}。履歷冇說明熟練程度或具體使用年期。`,
    projects: (names) => `相關嘅已記錄項目：\n${names.join("\n")}`,
    start: (rows) => `履歷記錄嘅入職日期：\n${rows.join("\n")}`,
    notDocumented: "未有記錄",
    leadership: (rows) => `履歷中記錄嘅領導能力資料：\n${rows.join("\n")}`,
    projectDetails: ({ title, overview }) => `項目：${title}。以下項目概述保留履歷原文（英文）：${overview}`,
    aerospace: (skills) => `履歷記錄嘅技能包括：${skills.join("、")}。呢啲技能可能適用於航空航天領域嘅軟件驗證或測試工作；履歷冇記錄航空航天行業工作經驗，亦唔代表具備該行業資格。`,
    profileLink: "查看職業檔案",
    resumeLink: "單頁履歷（英文 PDF）"
  },
  fr: {
    noMatch: "Je peux rechercher localement dans le CV, sans IA, mais je n’ai pas reconnu ce type de question. Essayez une question sur l’expérience, les projets, les compétences, la formation ou les certifications.",
    first: ({ role, company, period }) => `Le premier poste professionnel documenté est ${role} chez ${company} (${period}).`,
    latest: ({ role, company, period }) => `Le poste documenté le plus récent est ${role} chez ${company} (${period}).`,
    history: (rows) => `Employeurs et postes documentés :\n${rows.join("\n")}`,
    progression: (rows) => `Parcours chronologique des postes documentés (sans déduire de promotion) :\n${rows.join("\n")}`,
    countProjects: (count) => `Le CV documente ${count} projets.`,
    countAi: (count) => `${count} projets documentés mentionnent l’IA, l’apprentissage automatique ou l’IA générative.`,
    education: (rows) => `Formation documentée :\n${rows.join("\n")}`,
    certifications: (rows) => `Certifications documentées :\n${rows.join("\n")}`,
    proficiency: (names) => `Le CV mentionne ces compétences : ${names.join(", ")}. Il ne précise ni le niveau de maîtrise ni la durée d’utilisation.`,
    projects: (names) => `Projets documentés correspondants :\n${names.join("\n")}`,
    start: (rows) => `Dates de début documentées :\n${rows.join("\n")}`,
    notDocumented: "non documenté",
    leadership: (rows) => `Éléments documentés liés au leadership :\n${rows.join("\n")}`,
    projectDetails: ({ title, overview }) => `Projet : ${title}. Description tirée de la source, conservée en anglais : ${overview}`,
    aerospace: (skills) => `Les compétences documentées comprennent : ${skills.join(", ")}. Elles peuvent être transférables aux tests ou à la vérification logicielle dans l’aérospatiale. Le CV ne documente pas d’emploi dans ce secteur et n’établit aucune qualification sectorielle.`,
    profileLink: "Voir le profil",
    resumeLink: "CV d’une page (PDF anglais)"
  },
  es: {
    noMatch: "Puedo buscar determinísticamente en el currículum, sin IA, pero no reconocí este tipo de pregunta. Pruebe con experiencia, proyectos, habilidades, estudios o certificaciones.",
    first: ({ role, company, period }) => `El primer puesto profesional documentado es ${role} en ${company} (${period}).`,
    latest: ({ role, company, period }) => `El puesto documentado más reciente es ${role} en ${company} (${period}).`,
    history: (rows) => `Empleadores y puestos documentados:\n${rows.join("\n")}`,
    progression: (rows) => `Trayectoria cronológica de los puestos documentados (sin inferir ascensos):\n${rows.join("\n")}`,
    countProjects: (count) => `El currículum documenta ${count} proyectos.`,
    countAi: (count) => `${count} proyectos documentados mencionan IA, aprendizaje automático o IA generativa.`,
    education: (rows) => `Estudios documentados:\n${rows.join("\n")}`,
    certifications: (rows) => `Certificaciones documentadas:\n${rows.join("\n")}`,
    proficiency: (names) => `El currículum incluye estas habilidades: ${names.join(", ")}. No especifica el nivel de dominio ni la duración de uso.`,
    projects: (names) => `Proyectos documentados relacionados:\n${names.join("\n")}`,
    start: (rows) => `Fechas de inicio documentadas:\n${rows.join("\n")}`,
    notDocumented: "no documentado",
    leadership: (rows) => `Información documentada sobre liderazgo:\n${rows.join("\n")}`,
    projectDetails: ({ title, overview }) => `Proyecto: ${title}. Descripción de la fuente, conservada en inglés: ${overview}`,
    aerospace: (skills) => `Las habilidades documentadas incluyen: ${skills.join(", ")}. Podrían ser transferibles a pruebas o verificación de software aeroespacial. El currículum no documenta empleo en ese sector ni acredita cualificaciones específicas.`,
    profileLink: "Ver perfil profesional",
    resumeLink: "Currículum de una página (PDF en inglés)"
  },
  ru: {
    noMatch: "Я могу выполнять поиск по резюме без ИИ, но не распознал тип вопроса. Спросите об опыте, проектах, навыках, образовании или сертификатах.",
    first: ({ role, company, period }) => `Самая ранняя указанная должность — ${role} в компании ${company} (${period}).`,
    latest: ({ role, company, period }) => `Самая недавняя указанная должность — ${role} в компании ${company} (${period}).`,
    history: (rows) => `Указанные работодатели и должности:\n${rows.join("\n")}`,
    progression: (rows) => `Хронология указанных должностей (повышения не предполагаются):\n${rows.join("\n")}`,
    countProjects: (count) => `В резюме указано проектов: ${count}.`,
    countAi: (count) => `${count} указанных проектов связаны с ИИ, машинным обучением или генеративным ИИ.`,
    education: (rows) => `Указанное образование:\n${rows.join("\n")}`,
    certifications: (rows) => `Указанные сертификаты:\n${rows.join("\n")}`,
    proficiency: (names) => `В резюме перечислены навыки: ${names.join(", ")}. Уровень владения и длительность использования не указаны.`,
    projects: (names) => `Подходящие проекты, указанные в резюме:\n${names.join("\n")}`,
    start: (rows) => `Указанные даты начала работы:\n${rows.join("\n")}`,
    notDocumented: "не указано",
    leadership: (rows) => `Указанные сведения о лидерских навыках:\n${rows.join("\n")}`,
    projectDetails: ({ title, overview }) => `Проект: ${title}. Описание сохранено на языке исходного документа (английском): ${overview}`,
    aerospace: (skills) => `В резюме указаны навыки: ${skills.join(", ")}. Они могут быть применимы к тестированию или проверке ПО в аэрокосмической отрасли. Работа в этой отрасли и соответствующая квалификация в резюме не подтверждены.`,
    profileLink: "Профиль",
    resumeLink: "Резюме на одной странице (PDF на английском)"
  },
  ur: {
    noMatch: "میں ریزیومے میں AI کے بغیر تلاش کر سکتا ہوں، لیکن سوال کی قسم شناخت نہیں ہوئی۔ تجربے، منصوبوں، مہارتوں، تعلیم یا اسناد کے بارے میں پوچھیں۔",
    first: ({ role, company, period }) => `دستاویزی طور پر سب سے پہلی ملازمت ${company} میں ${role} تھی (${period})۔`,
    latest: ({ role, company, period }) => `دستاویزی طور پر حالیہ ترین عہدہ ${company} میں ${role} تھا (${period})۔`,
    history: (rows) => `دستاویزی آجر اور عہدے:\n${rows.join("\n")}`,
    progression: (rows) => `دستاویزی عہدوں کی زمانی ترتیب (ترقی یا پروموشن فرض نہیں کی گئی):\n${rows.join("\n")}`,
    countProjects: (count) => `ریزیومے میں ${count} منصوبے درج ہیں۔`,
    countAi: (count) => `${count} درج شدہ منصوبوں میں AI، مشین لرننگ یا جنریٹو AI کا ذکر ہے۔`,
    education: (rows) => `دستاویزی تعلیم:\n${rows.join("\n")}`,
    certifications: (rows) => `دستاویزی اسناد:\n${rows.join("\n")}`,
    proficiency: (names) => `ریزیومے میں یہ مہارتیں درج ہیں: ${names.join("،")}۔ مہارت کی سطح یا استعمال کی مدت درج نہیں۔`,
    projects: (names) => `متعلقہ دستاویزی منصوبے:\n${names.join("\n")}`,
    start: (rows) => `دستاویزی ملازمت کی ابتدائی تاریخیں:\n${rows.join("\n")}`,
    notDocumented: "درج نہیں",
    leadership: (rows) => `قیادت سے متعلق دستاویزی معلومات:\n${rows.join("\n")}`,
    projectDetails: ({ title, overview }) => `منصوبہ: ${title}۔ اصل ماخذ کی تفصیل انگریزی میں برقرار ہے: ${overview}`,
    aerospace: (skills) => `دستاویزی مہارتوں میں شامل ہیں: ${skills.join("،")}۔ یہ ایرو اسپیس سافٹ ویئر کی جانچ یا تصدیق میں قابلِ منتقلی ہو سکتی ہیں۔ ریزیومے ایرو اسپیس میں ملازمت یا اس شعبے کی اہلیت ثابت نہیں کرتا۔`,
    profileLink: "پیشہ ورانہ پروفائل",
    resumeLink: "ایک صفحے کا ریزیومے (انگریزی PDF)"
  },
  hi: {
    noMatch: "मैं बिना AI के बायोडाटा में खोज कर सकता हूँ, लेकिन प्रश्न का प्रकार पहचान नहीं पाया। अनुभव, परियोजनाओं, कौशल, शिक्षा या प्रमाणपत्रों के बारे में पूछें।",
    first: ({ role, company, period }) => `दस्तावेज़ में सबसे पहले दर्ज पद ${company} में ${role} था (${period})।`,
    latest: ({ role, company, period }) => `दस्तावेज़ में सबसे हाल का दर्ज पद ${company} में ${role} था (${period})।`,
    history: (rows) => `दर्ज नियोक्ता और पद:\n${rows.join("\n")}`,
    progression: (rows) => `दर्ज पदों का कालक्रम (पदोन्नति का अनुमान नहीं लगाया गया):\n${rows.join("\n")}`,
    countProjects: (count) => `बायोडाटा में ${count} परियोजनाएँ दर्ज हैं।`,
    countAi: (count) => `${count} दर्ज परियोजनाओं में AI, मशीन लर्निंग या जनरेटिव AI का उल्लेख है।`,
    education: (rows) => `दर्ज शिक्षा:\n${rows.join("\n")}`,
    certifications: (rows) => `दर्ज प्रमाणपत्र:\n${rows.join("\n")}`,
    proficiency: (names) => `बायोडाटा में ये कौशल दर्ज हैं: ${names.join(", ")}। दक्षता स्तर या उपयोग की अवधि दर्ज नहीं है।`,
    projects: (names) => `संबंधित दर्ज परियोजनाएँ:\n${names.join("\n")}`,
    start: (rows) => `दर्ज नौकरी शुरू होने की तारीखें:\n${rows.join("\n")}`,
    notDocumented: "दर्ज नहीं",
    leadership: (rows) => `नेतृत्व से संबंधित दर्ज जानकारी:\n${rows.join("\n")}`,
    projectDetails: ({ title, overview }) => `परियोजना: ${title}। स्रोत विवरण मूल अंग्रेज़ी में रखा गया है: ${overview}`,
    aerospace: (skills) => `दर्ज कौशलों में शामिल हैं: ${skills.join(", ")}। ये एयरोस्पेस सॉफ़्टवेयर परीक्षण या सत्यापन में उपयोगी हो सकते हैं। बायोडाटा एयरोस्पेस में नौकरी या क्षेत्र-विशिष्ट योग्यता दर्ज नहीं करता।`,
    profileLink: "पेशेवर प्रोफ़ाइल",
    resumeLink: "एक-पृष्ठ का बायोडाटा (अंग्रेज़ी PDF)"
  }
};

const QUESTION_RULES = [
  {
    kind: "first",
    english: "Which is the first company?",
    patterns: {
      fr: /\b(premier|première|premiere)\b.{0,55}\b(entreprise|société|societe|employeur|poste|emploi)\b|\b(entreprise|société|societe|employeur)\b.{0,40}\b(premier|première|premiere)\b/iu,
      es: /\b(primera|primer)\b.{0,45}\b(empresa|compañía|compania|empleador|puesto|trabajo)\b|\b(empresa|compañía|compania|empleador)\b.{0,35}\b(primera|primer)\b/iu,
      ru: /(первая|первый|самая ранняя).{0,45}(компания|работодатель|должность|работа)/iu,
      ur: /پہلی.{0,30}(کمپنی|ملازمت|نوکری|آجر)|پہلا.{0,30}(آجر|ادارہ|ملازم)/u,
      hi: /पहली.{0,30}(कंपनी|नौकरी|नियोक्ता|कंपनी)|पहला.{0,30}(नियोक्ता|पद|काम)/u,
      zh: /第一家.{0,12}(公司|企业)|最早.{0,12}(雇主|公司|职位)|第一份工作/u,
      yue: /第一間.{0,12}(公司|企業)|最早.{0,12}(僱主|公司|職位)|第一份工/u
    }
  },
  {
    kind: "latest",
    english: "Who was his latest employer?",
    patterns: {
      fr: /(dernier employeur|entreprise la plus récente|poste le plus récent)/iu,
      es: /(último empleador|última empresa|puesto más reciente)/iu,
      ru: /(последний работодатель|последняя компания|самая недавняя должность)/iu,
      ur: /(آخری آجر|آخری کمپنی|حالیہ ترین عہدہ)/u,
      hi: /(आखिरी नियोक्ता|अंतिम कंपनी|सबसे हाल का पद)/u,
      zh: /(最近的雇主|最后一家公司|最近的职位)/u,
      yue: /(最近嘅僱主|最後一間公司|最近嘅職位)/u
    }
  },
  {
    kind: "history",
    english: "Show the complete chronological employment history",
    patterns: {
      fr: /(historique complet|parcours professionnel complet|tous les employeurs)/iu,
      es: /(historial laboral completo|trayectoria profesional completa|todos los empleadores)/iu,
      ru: /(полная история работы|полная история трудоустройства|все работодатели)/iu,
      ur: /(مکمل ملازمت کی تاریخ|مکمل پیشہ ورانہ تاریخ|تمام آجر)/u,
      hi: /(पूरा कार्य इतिहास|पूर्ण रोजगार इतिहास|सभी नियोक्ता)/u,
      zh: /(完整的工作经历|完整工作历史|全部工作经历)/u,
      yue: /(完整嘅工作經驗|完整工作履歷|全部工作經驗)/u
    }
  },
  {
    kind: "progression",
    english: "How has his career progressed?",
    patterns: {
      fr: /(évolution|progression) de (sa|la) carrière/iu,
      es: /(evolución|progresión) de su carrera/iu,
      ru: /(как развивалась|развитие) карьера/iu,
      ur: /(کیریئر میں ترقی|پیشہ ورانہ ترقی|کیریئر کیسے آگے بڑھا)/u,
      hi: /(करियर में प्रगति|पेशेवर विकास|करियर कैसे आगे बढ़ा)/u,
      zh: /(职业发展|职业历程|事业如何发展)/u,
      yue: /(職業發展|事業歷程|事業點樣發展)/u
    }
  },
  {
    kind: "countAi",
    english: "How many projects document AI?",
    patterns: {
      fr: /(combien|nombre de).{0,35}(projets?).{0,35}(ia|intelligence artificielle)/iu,
      es: /(cuántos|número de).{0,35}(proyectos?).{0,35}(ia|inteligencia artificial)/iu,
      ru: /(сколько|число).{0,35}(проект).{0,35}(ии|искусственный интеллект)/iu,
      ur: /(کتنے|تعداد).{0,35}(منصوب).{0,35}(مصنوعی ذہانت|اے آئی|AI)/iu,
      hi: /(कितने|कितनी|कितना|संख्या).{0,35}(परियोजन).{0,35}(कृत्रिम बुद्धिमत्ता|एआई|AI)/iu,
      zh: /(多少|几个|项目数).{0,35}(项目).{0,30}(人工智能|AI|机器学习|生成式人工智能)|(多少|几个).{0,30}(人工智能|AI|机器学习|生成式人工智能).{0,20}项目/iu,
      yue: /(幾多|幾個|項目數).{0,35}(項目).{0,30}(人工智能|AI|機器學習|生成式人工智能)|(幾多|幾個).{0,30}(人工智能|AI|機器學習|生成式人工智能).{0,20}項目/iu
    }
  },
  {
    kind: "countProjects",
    english: "How many projects are documented?",
    patterns: {
      fr: /(combien|nombre de).{0,30}projets/iu,
      es: /(cuántos|número de).{0,30}proyectos/iu,
      ru: /(сколько|число).{0,30}проект/iu,
      ur: /(کتنے|تعداد).{0,30}منصوب/u,
      hi: /(कितने|कितनी|कितना|संख्या).{0,30}परियोजन/u,
      zh: /(多少|几个|项目总数).{0,20}项目/u,
      yue: /(幾多|幾個|項目總數).{0,20}項目/u
    }
  },
  {
    kind: "education",
    english: "What education is documented?",
    patterns: {
      fr: /(formation|études|éducation) documentées?/iu,
      es: /(estudios|formación|educación) documentados?/iu,
      ru: /(какое образование|образование указано)/iu,
      ur: /(کون سی تعلیم|تعلیم درج|تعلیمی قابلیت)/u,
      hi: /(कौन सी शिक्षा|दर्ज शिक्षा|शैक्षिक योग्यता)/u,
      zh: /(记录了什么教育|学历记录|教育经历)/u,
      yue: /(記錄咗乜嘢教育|學歷記錄|教育經歷)/u
    }
  },
  {
    kind: "certifications",
    english: "What certifications are documented?",
    patterns: {
      fr: /(certifications?|certificats?).{0,30}(documentés?|indiqués?|enregistrés?)/iu,
      es: /(certificaciones|certificados).{0,30}(documentad[oa]s?|registrados?)/iu,
      ru: /(какие сертификаты|сертификаты указаны)/iu,
      ur: /(کون سے سرٹیفکیٹ|اسناد درج|سرٹیفیکیشن)/u,
      hi: /(कौन से प्रमाणपत्र|प्रमाणपत्र दर्ज|सर्टिफिकेशन)/u,
      zh: /(记录了哪些证书|证书记录|认证记录)/u,
      yue: /(記錄咗邊啲證書|證書記錄|認證記錄)/u
    }
  },
  {
    kind: "proficiency",
    english: "What is his proficiency level in Python?",
    patterns: {
      fr: /(niveau|maîtrise).{0,25}(python|compétence)/iu,
      es: /(nivel|dominio).{0,25}(python|habilidad)/iu,
      ru: /(уровень владения|насколько хорошо).{0,25}python/iu,
      ur: /python.{0,25}(مہارت|مہارت کی سطح|کیا آتا)/iu,
      hi: /python.{0,25}(दक्षता|कौशल स्तर|कितना अच्छा)/iu,
      zh: /(python|掌握).{0,20}(熟练程度|水平|能力)/iu,
      yue: /(python|掌握).{0,20}(熟練程度|水平|能力)/iu
    }
  },
  {
    kind: "projectsByTechnology",
    english: "Which projects use Python?",
    patterns: {
      fr: /(projets?).{0,25}python|python.{0,25}projets?/iu,
      es: /(proyectos?).{0,25}python|python.{0,25}proyectos?/iu,
      ru: /(проекты?).{0,25}python|python.{0,25}проект/iu,
      ur: /python.{0,25}منصوب|منصوب.{0,25}python/iu,
      hi: /python.{0,25}परियोजन|परियोजन.{0,25}python/iu,
      zh: /python.{0,20}项目|项目.{0,20}python/iu,
      yue: /python.{0,20}項目|項目.{0,20}python/iu
    }
  },
  {
    kind: "startDate",
    english: "When did he start at Valeo?",
    patterns: {
      fr: /(quand|date).{0,35}(commencé|début).{0,20}valeo/iu,
      es: /(cuándo|fecha).{0,35}(empezó|comenzó|inicio).{0,20}valeo/iu,
      ru: /(когда|дата).{0,35}(начал|начала).{0,20}valeo/iu,
      ur: /(کب|تاریخ).{0,35}(شروع|آغاز).{0,20}valeo/u,
      hi: /(कब|तारीख).{0,35}(शुरू|आरंभ).{0,20}valeo/u,
      zh: /(何时|什么时候|开始日期).{0,20}valeo/iu,
      yue: /(幾時|幾時開始|開始日期).{0,20}valeo/iu
    }
  },
  {
    kind: "leadership",
    english: "What leadership qualities are documented?",
    patterns: {
      fr: /(qualités|compétences|expérience).{0,25}(leadership|direction)/iu,
      es: /(cualidades|competencias|experiencia).{0,25}(liderazgo|dirección)/iu,
      ru: /(лидерские качества|навыки руководства|опыт руководства)/iu,
      ur: /(قیادت کی صلاحیت|قیادت کی مہارت|قیادت کا تجربہ)/u,
      hi: /(नेतृत्व क्षमता|नेतृत्व कौशल|नेतृत्व अनुभव)/u,
      zh: /(领导能力|领导素质|领导经验)/u,
      yue: /(領導能力|領導特質|領導經驗)/u
    }
  },
  {
    kind: "projectDetails",
    english: "Tell me about the VW e-Drive inverter project.",
    patterns: {
      fr: /(projet).{0,40}(vw|onduleur|e-drive)/iu,
      es: /(proyecto).{0,40}(vw|inversor|e-drive)/iu,
      ru: /(проект).{0,40}(vw|инвертор|e-drive)/iu,
      ur: /(منصوب).{0,40}(vw|انورٹر|e-drive)/iu,
      hi: /(परियोजना|प्रोजेक्ट).{0,40}(vw|इन्वर्टर|e-drive)/iu,
      zh: /项目.{0,35}(vw|逆变器|e-drive)|vw.{0,35}项目/iu,
      yue: /項目.{0,35}(vw|逆變器|e-drive)|vw.{0,35}項目/iu
    }
  },
  {
    kind: "aerospace",
    english: "Can his skills transfer to aerospace?",
    patterns: {
      fr: /(aérospatial|aéronautique|spatial)/iu,
      es: /(aeroespacial|aeronáutica)/iu,
      ru: /(аэрокосмическ|авиационн)/iu,
      ur: /(ایرو اسپیس|فضائی|ہوابازی)/u,
      hi: /(एयरोस्पेस|विमानन|अंतरिक्ष उद्योग)/u,
      zh: /(航空航天|航天工业|航空业)/u,
      yue: /(航空航天|航天工業|航空業)/u
    }
  }
];

const INDUSTRY_TRANSFER_TERMS = {
  fr: /(compétence|transfér|applic|utilis|pourrait)/iu,
  es: /(habilidad|transfer|aplic|utiliz|podría)/iu,
  ru: /(навык|перенос|примен|использ|могут)/iu,
  ur: /(مہارت|منتقل|قابل|استعمال|ہو سکتے)/u,
  hi: /(कौशल|स्थानांतरित|लागू|उपयोग|हो सकते)/u,
  zh: /(技能|转移|适用|应用|可以)/u,
  yue: /(技能|轉移|適用|應用|可以)/u
};

function baseLanguage(code) {
  const normalized = String(code || "").toLowerCase();
  if (/^(yue|zh-yue|zh-hk)(?:-|$)/u.test(normalized)) return "yue";
  const base = normalized.split("-")[0];
  if (base === "cmn" || base === "zho") return "zh";
  if (base === "yue") return "yue";
  return Object.hasOwn(LANGUAGE_NAMES, base) ? base : null;
}

function detectOfflineLanguage(question) {
  if (/[\u0400-\u04ff]/u.test(question)) return "ru";
  if (/[\u0900-\u097f]/u.test(question)) return "hi";
  if (/[\u3400-\u9fff]/u.test(question)) {
    return /(係|唔|嘅|咗|佢|喺|冇|嚟|邊|幾多|幾個)/u.test(question) ? "yue" : "zh";
  }
  if (/[\u0600-\u06ff]/u.test(question)) {
    return /(پہل|کمپن|آجر|ملازمت|کیا|ہے|ہیں|نہیں|کے|کی|کا)/u.test(question) ||
      /[ٹڈڑںھۂےچگژپک]/u.test(question) ? "ur" : "ar";
  }
  if (/\b(el|los|las|una|cual|cuál|quien|quién|cuantos|cuántos|empresa|empleador|proyecto|proyectos|experiencia|currículum|certificaciones|trayectoria|laboral|primer[oa]?|sus?|fue|cómo|como|cuándo|cuando|por qué)\b/iu.test(question) || /[¿¡ñ]/iu.test(question)) return "es";
  if (/\b(quelle|quelles|quel|quels|qui|combien|entreprise|employeur|projet|projets|expérience|formation|certifications|parcours|historique|professionnel|carrière|emploi|premier|première|comment|quand|pourquoi|votre|vous|ses?)\b/iu.test(question) || /[àâçéèêëîïôùûüÿœ]/iu.test(question)) return "fr";
  if (/[áíóú]/iu.test(question)) return "es";
  return null;
}

function mapOfflineQuestion(question, language) {
  for (const rule of QUESTION_RULES) {
    if (rule.patterns[language]?.test(question) &&
      (rule.kind !== "aerospace" || INDUSTRY_TRANSFER_TERMS[language]?.test(question))) {
      return { kind: rule.kind, englishQuestion: rule.english };
    }
  }
  return null;
}

function formatOfflineAnswer(model, result, language, kind) {
  const text = ANSWERS[language];
  const evidenceIds = new Set((result.evidence || []).map((item) => item.id));
  const employment = (model.employment || []).filter((item) => evidenceIds.has(item.id));
  const recordFields = (item) => ({
    role: item.localized?.en?.role || item.role || item.id,
    company: item.localized?.en?.company || item.company || item.id,
    period: item.localized?.en?.period || item.period || ""
  });
  if (kind === "first") {
    const first = employment[0] || model.employment
      .filter((item) => item.startDate)
      .sort((a, b) => a.startDate.year - b.startDate.year ||
        (a.startDate.month || 1) - (b.startDate.month || 1))[0];
    return first ? text.first(recordFields(first)) : text.noMatch;
  }
  if (kind === "latest") {
    const latest = employment[0];
    return latest ? text.latest(recordFields(latest)) : text.noMatch;
  }
  if (kind === "history" || kind === "progression") {
    const records = (model.employment || []).filter((item) => item.startDate)
      .sort((a, b) => a.startDate.year - b.startDate.year ||
        (a.startDate.month || 1) - (b.startDate.month || 1));
    const rows = records.map((item) => {
      const { role, company, period } = recordFields(item);
      return `• ${company} — ${role} (${period})`;
    });
    return rows.length ? text[kind === "history" ? "history" : "progression"](rows) : text.noMatch;
  }
  if (kind === "countProjects" || kind === "countAi") {
    const count = result.answer.match(/\d+/u)?.[0];
    return count ? text[kind](count) : text.noMatch;
  }
  if (kind === "education" || kind === "certifications") {
    const rows = (result.evidence || []).map((item) => `• ${item.title}`).filter(Boolean);
    return rows.length ? text[kind](rows) : text.noMatch;
  }
  if (kind === "proficiency") {
    const names = (result.evidence || []).map((item) => item.title).filter(Boolean);
    return names.length ? text.proficiency(names) : text.noMatch;
  }
  if (kind === "projectsByTechnology" || kind === "leadership") {
    const rows = (result.evidence || []).map((item) => `• ${item.title}`).filter(Boolean);
    return rows.length ? text[kind === "leadership" ? "leadership" : "projects"](rows) : text.noMatch;
  }
  if (kind === "startDate") {
    const rows = employment.map((item) => {
      const { role, company } = recordFields(item);
      const date = item.startDate
        ? `${item.startDate.year}${item.startDate.month ? `-${String(item.startDate.month).padStart(2, "0")}` : ""}`
        : text.notDocumented;
      return `• ${company} — ${role}: ${date}`;
    });
    return rows.length ? text.start(rows) : text.noMatch;
  }
  if (kind === "projectDetails") {
    const project = (model.projects || []).find((item) => evidenceIds.has(item.id));
    const title = project?.localized?.en?.title;
    const overview = project?.localized?.en?.overview;
    return title && overview ? text.projectDetails({ title, overview }) : text.noMatch;
  }
  if (kind === "aerospace") {
    const skills = (result.evidence || []).map((item) => item.title).filter(Boolean);
    return text.aerospace(skills.length ? skills : ["software testing"]);
  }
  return text.noMatch;
}

function offlineLanguageName(code) {
  return LANGUAGE_NAMES[baseLanguage(code)] || null;
}

function offlineAnswerTexts(code) {
  return ANSWERS[baseLanguage(code)] || null;
}

export {
  baseLanguage,
  detectOfflineLanguage,
  formatOfflineAnswer,
  mapOfflineQuestion,
  offlineAnswerTexts,
  offlineLanguageName
};
