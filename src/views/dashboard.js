import { cloneTemplate } from "../dom.js";
import { isOverdue } from "../utils/date.js";
import { taskCard } from "./components.js";

export function renderDashboard(root, tasks) {
  const view = cloneTemplate("dashboard-template");
  root.replaceChildren(view);

  const total = tasks.length;
  const done = tasks.filter((task) => task.status === "done").length;
  const doing = tasks.filter((task) => task.status === "doing").length;
  const overdue = tasks.filter(isOverdue).length;

  const metrics = [
    { label: "Усього задач", value: total },
    { label: "Виконано", value: done },
    { label: "У процесі", value: doing },
    { label: "Прострочено", value: overdue },
  ];

  document.getElementById("metrics").innerHTML = metrics
    .map(
      (metric) => `
      <article class="metric-card">
        <p class="metric-label">${metric.label}</p>
        <p class="metric-value">${metric.value}</p>
      </article>
    `,
    )
    .join("");

  const upcoming = tasks
    .filter((task) => task.status !== "done")
    .sort((left, right) => left.deadline.localeCompare(right.deadline))
    .slice(0, 5);

  const container = document.getElementById("upcoming-list");
  if (upcoming.length === 0) {
    container.innerHTML = '<p class="empty">Немає активних задач.</p>';
    return;
  }

  container.innerHTML = upcoming.map((task) => taskCard(task, { compact: true })).join("");
}
