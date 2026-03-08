import { priorityLabels, statusLabels } from "../constants.js";
import { formatDate } from "../utils/date.js";
import { escapeHtml } from "../utils/strings.js";

export function taskCard(task, options = {}) {
  const compact = options.compact === true;

  return `
    <article class="task-item">
      <header class="task-header">
        <div>
          <h3 class="task-title">${escapeHtml(task.title)}</h3>
          <p class="task-meta">${escapeHtml(task.category)} · дедлайн ${formatDate(task.deadline)}</p>
          ${task.description ? `<p class="task-meta">${escapeHtml(task.description)}</p>` : ""}
        </div>
        <div class="task-chips">
          <span class="chip chip--${task.priority}">${priorityLabels[task.priority]}</span>
          <span class="chip chip--status-${task.status}">${statusLabels[task.status]}</span>
        </div>
      </header>

      ${
        compact
          ? ""
          : `
          <div class="task-actions">
            <button type="button" class="button button--ghost" data-action="toggle" data-id="${task.id}">Змінити статус</button>
            <button type="button" class="button button--ghost" data-action="edit" data-id="${task.id}">Редагувати</button>
            <button type="button" class="button button--danger" data-action="delete" data-id="${task.id}">Видалити</button>
          </div>
        `
      }
    </article>
  `;
}

export function barRow(label, value, total, accent) {
  const percent = Math.round((value / total) * 100);
  return `
    <article class="bar-item">
      <strong>${label}</strong>
      <div class="bar-track" role="img" aria-label="${label}: ${percent}%">
        <div class="bar-fill ${accent ? "bar-fill--accent" : ""}" style="width: ${percent}%"></div>
      </div>
      <span>${value}</span>
    </article>
  `;
}
