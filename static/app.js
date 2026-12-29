import { getCatalog, findProjects, answerFor } from "./catalog.mjs";

const projectList = document.querySelector("#project-list");
const projectCount = document.querySelector("#project-count");
const chatForm = document.querySelector("#chat-form");
const chatInput = document.querySelector("#chat-input");
const chatMessages = document.querySelector("#chat-messages");
const chatPanel = document.querySelector("#chat-panel");
const chatToggle = document.querySelector("#chat-toggle");
const chatMinimize = document.querySelector("#chat-minimize");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const requestedCategory = new URLSearchParams(window.location.search).get("category");
let activeCategory = ["AI", "Other"].find((category) => category.toLowerCase() === requestedCategory?.toLowerCase()) ?? "All";

filterButtons.forEach((button) => {
  const selected = button.dataset.category === activeCategory;
  button.classList.toggle("active", selected);
  button.setAttribute("aria-pressed", String(selected));
});

function setChatExpanded(expanded) {
  chatPanel.hidden = !expanded;
  chatToggle.setAttribute("aria-expanded", String(expanded));
  chatToggle.setAttribute("aria-label", expanded ? "Project guide chat is open" : "Open project guide chat");
  if (expanded) chatInput.focus();
  else chatToggle.focus();
}

chatToggle.addEventListener("click", () => setChatExpanded(true));
chatMinimize.addEventListener("click", () => setChatExpanded(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !chatPanel.hidden) {
    setChatExpanded(false);
  }
});

function renderProjects(projects) {
  projectCount.textContent = `${projects.length} ${projects.length === 1 ? "project" : "projects"}`;
  if (!projects.length) {
    projectList.innerHTML = '<p class="empty-state">No projects in this category yet.</p>';
    return;
  }
  projectList.replaceChildren(...projects.map((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.id = `project-${project.id}`;
    card.innerHTML = `
      <div class="card-top"><span class="category-pill ${project.category === "Other" ? "other" : ""}"></span><span class="card-arrow" aria-hidden="true">↗</span></div>
      <h3></h3><p></p><div class="tech-list"></div>`;
    card.querySelector(".category-pill").textContent = project.category;
    card.querySelector("h3").textContent = project.name;
    card.querySelector("p").textContent = project.description;
    const techList = card.querySelector(".tech-list");
    project.technologies.forEach((technology) => {
      const tag = document.createElement("span");
      tag.className = "tech-tag";
      tag.textContent = technology;
      techList.append(tag);
    });
    return card;
  }));
}

async function loadProjects(category = activeCategory) {
  if (!projectList || !projectCount) return;
  activeCategory = category;
  projectList.innerHTML = '<p class="loading-message">Gathering projects...</p>';
  try {
    const projects = await getCatalog();
    renderProjects(category === "All" ? projects : projects.filter((project) => project.category === category));
    if (window.location.hash.startsWith("#project-")) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  } catch {
    projectCount.textContent = "Unavailable";
    projectList.innerHTML = '<p class="empty-state">Projects could not be loaded. Please refresh the page.</p>';
  }
}

function addMessage(text, isUser, projects = []) {
  const message = document.createElement("div");
  message.className = `message ${isUser ? "user-message" : "assistant-message"}`;
  const label = document.createElement("span");
  label.className = "message-label";
  label.textContent = isUser ? "YOU" : "PROJECT GUIDE";
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  message.append(label, paragraph);
  if (!isUser && projects.length) {
    const links = document.createElement("div");
    links.className = "result-links";
    projects.forEach((project) => {
      const link = document.createElement("button");
      link.type = "button";
      link.className = "result-link";
      link.textContent = `${project.name} · ${project.category}`;
      link.addEventListener("click", () => {
        if (!projectList) {
          window.location.href = `/?category=${encodeURIComponent(project.category)}#project-${encodeURIComponent(project.id)}`;
          return;
        }
        const card = document.querySelector(`#project-${CSS.escape(project.id)}`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
        else {
          filterButtons.forEach((button) => {
            const selected = button.dataset.category === project.category;
            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", String(selected));
          });
          loadProjects(project.category).then(() => {
            document.querySelector(`#project-${CSS.escape(project.id)}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
          });
        }
      });
      links.append(link);
    });
    message.append(links);
  }
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    loadProjects(button.dataset.category);
  });
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    chatInput.value = button.textContent;
    chatForm.requestSubmit();
  });
});

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;
  addMessage(message, true);
  chatInput.value = "";
  const submitButton = chatForm.querySelector("button");
  submitButton.disabled = true;
  try {
    const projects = findProjects(message, await getCatalog());
    addMessage(answerFor(projects), false, projects);
  } catch (error) {
    addMessage(error.message || "The project guide is unavailable right now. Please try again.", false);
  } finally {
    submitButton.disabled = false;
    chatInput.focus();
  }
});

if (projectList) loadProjects();
