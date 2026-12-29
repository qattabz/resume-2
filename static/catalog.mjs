const stopWords = new Set([
  "a", "an", "and", "are", "about", "can", "do", "does", "for", "how", "i",
  "in", "is", "it", "me", "of", "on", "or", "project", "projects", "show",
  "tell", "the", "what", "which", "who", "with", "you",
]);

let catalogPromise;

export function getCatalog() {
  if (!catalogPromise) {
    catalogPromise = fetch("/static/projects.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Could not load the project catalog (HTTP ${response.status}).`);
        return response.json();
      })
      .then((projects) => {
        if (!Array.isArray(projects) || !projects.every((project) =>
          project && ["id", "name", "category", "description"].every((key) => typeof project[key] === "string")
          && ["technologies", "tags"].every((key) =>
            Array.isArray(project[key]) && project[key].every((value) => typeof value === "string")))) {
          throw new Error("The project catalog has an invalid format.");
        }
        return projects;
      })
      .catch((error) => {
        catalogPromise = undefined;
        throw error;
      });
  }
  return catalogPromise;
}

function tokens(text) {
  return new Set((text.toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter((word) => word.length > 1 && !stopWords.has(word)));
}

export function findProjects(message, projects) {
  const query = tokens(message);
  return projects
    .map((project, index) => {
      const searchable = tokens([
        project.name, project.category, project.description, ...project.technologies, ...project.tags,
      ].join(" "));
      const score = [...query].filter((word) => searchable.has(word)).length;
      return { project, index, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 3)
    .map((entry) => entry.project);
}

export function answerFor(projects) {
  if (!projects.length) {
    return "I couldn't find a direct match in this project catalog. Try a topic such as education, images, support, events, finance, or recipes.";
  }
  const names = projects.map((project) => project.name).join(", ");
  return `These catalog projects look relevant: ${names}. Their descriptions and technologies are listed below.`;
}
