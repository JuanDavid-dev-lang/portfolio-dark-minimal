// ==========================================================================
// Portafolio — script.js
// 1) Datos de proyectos (editar aquí para añadir/quitar proyectos)
// 2) Render dinámico del grid
// 3) Scroll suave entre secciones
// 4) Animación de aparición al hacer scroll (IntersectionObserver)
// ==========================================================================

// ---------- 1) Datos de proyectos ----------
// Para añadir un proyecto nuevo, agrega un objeto más a este array.
const projects = [
  {
    title: "Proyecto Uno",
    description: "Breve descripción placeholder de un proyecto frontend hecho con HTML, CSS y JS.",
    link: "#"
  },
  {
    title: "Proyecto Dos",
    description: "Otra descripción de ejemplo. Reemplázala con el detalle real del proyecto.",
    link: "#"
  },
  {
    title: "Proyecto Tres",
    description: "Placeholder de un tercer proyecto: app, landing page o experimento.",
    link: "#"
  },
  {
    title: "Proyecto Cuatro",
    description: "Cuarto proyecto de ejemplo, listo para ser reemplazado por contenido real.",
    link: "#"
  }
];

// ---------- 2) Render dinámico del grid ----------
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  // Construye el HTML de cada card a partir del array `projects`
  grid.innerHTML = projects
    .map(
      (project) => `
      <article class="project-card">
        <h3 class="project-card__title">${project.title}</h3>
        <p class="project-card__desc">${project.description}</p>
        <a class="project-card__link" href="${project.link}" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
      </article>
    `
    )
    .join("");
}

// ---------- 3) Scroll suave entre secciones ----------
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

// ---------- 4) Animación de aparición al hacer scroll ----------
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // solo anima una vez
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

// ---------- Inicialización ----------
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initSmoothScroll();
  initScrollReveal();
});
