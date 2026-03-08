export function cloneTemplate(templateId) {
  const template = document.getElementById(templateId);
  return template.content.cloneNode(true);
}

export function setActiveTab(route) {
  document.querySelectorAll(".tab-link").forEach((link) => {
    const isActive = link.dataset.route === route;
    link.classList.toggle("active", isActive);
    link.setAttribute("aria-current", isActive ? "page" : "false");
  });
}
