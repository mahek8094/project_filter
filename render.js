const projects = [
  {
    id: 1,
    title: "MediAssist",
    category: "AI",
    description: "AI healthcare assistant concept for quick symptom guidance and triage.",
    stack: ["Python", "LLM", "Prompt Engineering"]
  },
  {
    id: 2,
    title: "Online Grocery Shop",
    category: "Web",
    description: "Responsive storefront with dynamic product browsing and clean UI.",
    stack: ["HTML5", "CSS3", "JavaScript"]
  },
  {
    id: 3,
    title: "DevVault",
    category: "Fullstack",
    description: "Full-stack code snippet and developer bookmark manager web app.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"]
  },
  {
    id: 4,
    title: "Car Price Prediction System",
    category: "AI",
    description: "Regression-based machine learning model for accurate price estimation.",
    stack: ["Python", "Scikit-Learn", "Data Preprocessing"]
  }
];

const filterBar = document.getElementById("filter-bar");
const projectGrid = document.getElementById("project-grid");
const projectCount = document.getElementById("project-count");
const filterButtons = filterBar ? filterBar.querySelectorAll(".filter-btn") : [];

function getBadgeClass(category) {
  switch (category) {
    case "AI":
      return "badge-ai";
    case "Web":
      return "badge-web";
    case "Fullstack":
      return "badge-fullstack";
    default:
      return "badge-web";
  }
}

function renderProjects(items) {
  if (!projectGrid) return;

  if (projectCount) {
    projectCount.textContent = `${items.length} ${items.length === 1 ? "Project" : "Projects"}`;
  }

  if (!items.length) {
    projectGrid.innerHTML = `<p class="empty-state">No projects found for this category.</p>`;
    return;
  }

  projectGrid.innerHTML = items
    .map(
      (project, index) => `
      <article class="project-card">
        <div>
          <div class="card-header">
            <span class="project-badge ${getBadgeClass(project.category)}">
              <span class="badge-dot"></span>
              ${project.category}
            </span>
            <span class="project-index">0${index + 1}</span>
          </div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
        <div class="card-footer">
          ${project.stack.map((tech) => `<span class="project-tag">${tech}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");
}

if (filterBar) {
  filterBar.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn || !filterBar.contains(btn)) return;

    const category = btn.dataset.category;

    filterButtons.forEach((button) => {
      button.classList.remove("active");
    });
    btn.classList.add("active");

    const filteredProjects =
      category === "all"
        ? projects
        : projects.filter((project) => project.category === category);

    renderProjects(filteredProjects);
  });
}

// Initial render
renderProjects(projects);