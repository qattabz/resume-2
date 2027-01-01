(() => {
  const stageInfo = {
    "raw-data": {
      title: "Raw Data — the source",
      explanation: "Digital information arrives in many formats and must be collected with its context and quality intact.",
      concepts: "Structured records, text and documents, images and video, audio, GPS and IoT telemetry",
      technologies: "CSV, SQL, JSON, object storage, event streams, sensors",
      applications: "Operational records, customer interactions, medical imagery, vehicle telemetry"
    },
    "data-engineering": {
      title: "Data Engineering — make data machine-ready",
      explanation: "Pipelines collect, validate, clean, transform and label information before models use it.",
      concepts: "Ingestion, quality checks, normalization, labeling, feature extraction, vector embeddings",
      technologies: "SQL, Python, Kafka, Spark, Airflow, dbt, vector databases",
      applications: "Reliable analytics, governed datasets, searchable knowledge and training data"
    },
    "machine-learning": {
      title: "Machine Learning — learn patterns",
      explanation: "Algorithms learn patterns from examples to classify, estimate, group or predict outcomes.",
      concepts: "Supervised, unsupervised and reinforcement learning; classification, regression, clustering",
      technologies: "scikit-learn, XGBoost, feature pipelines, model evaluation",
      applications: "Fraud detection, demand forecasting, recommendations, predictive maintenance"
    },
    "deep-learning": {
      title: "Deep Learning & Neural Networks",
      explanation: "Layered neural networks learn representations by passing signals through connected neurons and adjusting weights during training.",
      concepts: "Input, hidden and output layers; neurons; weighted connections; activation; backpropagation; optimization",
      technologies: "PyTorch, TensorFlow, CNNs, sequence models, transformers",
      applications: "Image and speech recognition, complex sensor analysis, language understanding"
    },
    "generative-ai": {
      title: "Generative AI & LLMs — create and reason over context",
      explanation: "Generative models process tokens and context to infer and produce text, code, images, audio or other outputs.",
      concepts: "Transformer architecture, tokenization, attention mechanisms, embeddings, context windows, fine-tuning, RAG, inference",
      technologies: "Transformers, PyTorch, model APIs, vector search, retrieval pipelines",
      applications: "Question answering, summarization, code assistance, multimodal content generation"
    },
    "ai-agents": {
      title: "AI Agents — turn model capability into action",
      explanation: "Agents combine model reasoning with plans, memory and tools; agentic workflows coordinate multiple steps and services.",
      concepts: "Planning, reasoning, RAG, vector databases, memory, tool calling, API integration, multi-agent orchestration, evaluation and human oversight",
      technologies: "Function calling, workflow orchestration, vector stores, APIs, agent frameworks",
      applications: "Research and analysis workflows, service automation, controlled multi-step operations"
    },
    "intelligent-applications": {
      title: "Intelligent Applications — real-world impact",
      explanation: "AI capabilities are integrated into products and workflows with domain data, safety controls and human review.",
      concepts: "Model integration, user experience, monitoring, governance, reliability, feedback loops",
      technologies: "Application APIs, edge inference, observability, access controls, deployment pipelines",
      applications: "Healthcare, finance, manufacturing, transportation, education, cybersecurity, agriculture, business automation, scientific research"
    }
  };

  const flow = document.querySelector(".ai-tech-flow");
  const buttons = [...document.querySelectorAll(".pipeline-stage[data-stage]")];
  const title = document.getElementById("ai-stage-title");
  const prompt = document.getElementById("ai-stage-prompt");
  const info = {
    explanation: document.getElementById("ai-stage-explanation"),
    concepts: document.getElementById("ai-stage-concepts"),
    technologies: document.getElementById("ai-stage-technologies"),
    applications: document.getElementById("ai-stage-applications")
  };
  const toggle = document.getElementById("ai-flow-toggle");
  if (!flow || !buttons.length || !title || !prompt || Object.values(info).some((node) => !node) || !toggle) return;

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const details = stageInfo[button.dataset.stage];
      if (!details) return;
      for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
      title.textContent = details.title;
      prompt.hidden = true;
      for (const [key, node] of Object.entries(info)) node.textContent = details[key];
      flow.classList.add("has-stage-selection");
    });
  }

  toggle.addEventListener("click", () => {
    const paused = flow.classList.toggle("is-paused");
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.textContent = paused ? "Resume animation" : "Pause animation";
  });

  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    flow.classList.add("is-paused");
    toggle.disabled = true;
    toggle.textContent = "Animation paused (reduced motion)";
    toggle.setAttribute("aria-pressed", "true");
  }
})();
