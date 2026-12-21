"use strict";
const data = window.PORTFOLIO;
const levels = { low: "Bajo", medium: "Medio", high: "Alto" };
const grid = document.getElementById("tool-grid");
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
function renderTools(filter = "all") {
  grid.replaceChildren();
  const tools = data.tools.filter(tool => filter === "all" || tool.category === filter);
  for (const tool of tools) {
    const card = element("article", "tool-card");
    const top = element("div", "tool-top");
    const icon = element("span", "tool-icon");
    icon.setAttribute("aria-hidden", "true");
    const logo = element("img", "tool-logo");
    logo.src = tool.icon;
    logo.alt = "";
    logo.width = 40;
    logo.height = 40;
    logo.decoding = "async";
    icon.append(logo);
    const level = Object.hasOwn(levels, tool.level) ? tool.level : "low";
    top.append(icon, element("span", `level ${level}`, levels[level]));
    const name = element("h3", "", tool.name);
    const description = element("p", "", tool.description);
    const meter = element("div", `level-meter ${level}`);
    meter.setAttribute("aria-hidden", "true");
    const count = { low: 1, medium: 2, high: 3 }[level];
    for (let i = 0; i < 3; i++) meter.append(element("span", i < count ? "filled" : ""));
    card.append(top, name, description, meter);
    grid.append(card);
  }
  document.getElementById("tool-count").textContent = `${tools.length} herramientas · ${filter === "all" ? "Todas las áreas" : document.querySelector(`[data-filter="${filter}"]`).textContent}`;
}
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
    renderTools(button.dataset.filter);
  });
});
renderTools();
for (const contact of data.contacts) {
  const link = element("a", "network-card");
  link.href = contact.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `${contact.name}, ${contact.role}. Visitar web en una nueva pestaña`);
  const mark = element("span", "network-mark", contact.mark);
  mark.setAttribute("aria-hidden", "true");
  const text = element("div", "network-text");
  text.append(element("h3", "", contact.name), element("p", "", contact.role), element("span", "network-domain", contact.domain));
  link.append(mark, text);
  document.getElementById("network-grid").append(link);
}
if (data.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
  const action = document.getElementById("contact-primary");
  action.href = `mailto:${data.email}`;
  action.textContent = "Escríbeme por email";
  action.removeAttribute("target");
  const address = document.getElementById("contact-address");
  address.textContent = data.email;
  address.hidden = false;
}
document.getElementById("year").textContent = new Date().getFullYear();

// Reseñas compartidas mediante API de Vercel y almacenamiento en GitHub.
(() => {
  const form = document.getElementById("review-form");
  if (!form) return;
  const params = new URLSearchParams(location.search);
  const invite = params.get("invitar") || "";
  const inviteMessage = document.getElementById("review-invite-message");
  const comment = document.getElementById("review-comment");
  const count = document.getElementById("word-count");
  const status = document.getElementById("review-status");
  const list = document.getElementById("reviews-list");
  if (invite) {
    form.hidden = false;
    inviteMessage.hidden = true;
  }
  const words = value => value.trim() ? value.trim().split(/\s+/).length : 0;
  function updateCount() {
    const n = words(comment.value);
    count.textContent = `${n} / 400 palabras`;
    count.classList.toggle("over-limit", n > 400);
  }
  function render(reviews) {
    list.replaceChildren();
    if (!reviews.length) {
      const empty = document.createElement("p");
      empty.className = "review-empty";
      empty.textContent = "Todavía no hay reseñas publicadas.";
      list.append(empty);
      return;
    }
    reviews.slice().reverse().forEach(review => {
      const card = document.createElement("article");
      card.className = "review-card";
      const heading = document.createElement("h4");
      heading.textContent = review.name;
      const course = document.createElement("small");
      course.textContent = review.course;
      const stars = document.createElement("div");
      stars.className = "review-stars";
      stars.textContent = "★".repeat(review.rating) + "☆".repeat(5-review.rating);
      stars.setAttribute("aria-label", `${review.rating} de 5 estrellas`);
      const text = document.createElement("p");
      text.textContent = review.comment;
      const date = document.createElement("small");
      date.textContent = new Date(review.date).toLocaleDateString("es-ES");
      card.append(heading, course, stars, text, date);
      list.append(card);
    });
  }
  async function loadReviews() {
    try {
      const response = await fetch("/api/reviews");
      if (!response.ok) throw new Error("No se pudieron cargar las reseñas.");
      render(await response.json());
    } catch {
      list.textContent = "No se han podido cargar las reseñas en este momento.";
    }
  }
  comment.addEventListener("input", updateCount);
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const n = words(comment.value);
    if (n > 400) {
      status.textContent = "El comentario supera el límite de 400 palabras.";
      return;
    }
    const rating = Number(form.querySelector('input[name="rating"]:checked')?.value);
    const name = document.getElementById("review-name").value.trim();
    const course = document.getElementById("review-course").value.trim();
    if (!rating || !comment.value.trim() || !name || !course || !invite) {
      status.textContent = "Completa todos los campos y utiliza el enlace de invitación.";
      return;
    }
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = "Enviando reseña…";
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invite, name, course, rating, comment: comment.value.trim() })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo enviar.");
      form.reset();
      updateCount();
      status.textContent = result.message;
    } catch (error) {
      status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  });
  updateCount();
  loadReviews();
})();
