import { cloneTemplate } from "../dom.js";
import { addDays } from "../utils/date.js";
import { taskCard } from "./components.js";

export function renderTasks(root, state, actions) {
  const view = cloneTemplate("tasks-template");
  root.replaceChildren(view);

  const form = document.getElementById("task-form");
  const formTitle = document.getElementById("form-title");
  const submitButton = document.getElementById("submit-btn");
  const resetButton = document.getElementById("reset-form");
  const searchInput = document.getElementById("search-input");
  const statusFilter = document.getElementById("status-filter");
  const list = document.getElementById("task-list");

  const editingTask = state.editingId
    ? state.tasks.find((task) => task.id === state.editingId) || null
    : null;

  if (editingTask) {
    fillForm(form, editingTask);
    formTitle.textContent = "Редагувати задачу";
    submitButton.textContent = "Оновити задачу";
  } else {
    form.elements.deadline.value = addDays(1);
  }

  searchInput.value = state.filters.query;
  statusFilter.value = state.filters.status;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = actions.onFormSubmit(form);
    if (!result.ok) {
      alert(result.error);
      return;
    }

    actions.refresh();
  });

  resetButton.addEventListener("click", () => {
    actions.onResetEdit();
    actions.refresh();
  });

  searchInput.addEventListener("input", (event) => {
    actions.onQueryChange(String(event.target.value || ""));
    renderTaskList(list, state);
  });

  statusFilter.addEventListener("change", (event) => {
    actions.onStatusFilterChange(String(event.target.value || "all"));
    renderTaskList(list, state);
  });

  list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) {
      return;
    }

    const action = button.dataset.action;
    const taskId = button.dataset.id;

    if (action === "edit") {
      actions.onStartEdit(taskId);
      actions.refresh();
      return;
    }

    if (action === "delete") {
      const deleted = actions.onDelete(taskId);
      if (deleted) {
        renderTaskList(list, state);
      }
      return;
    }

    if (action === "toggle") {
      const toggled = actions.onToggle(taskId);
      if (toggled) {
        renderTaskList(list, state);
      }
    }
  });

  renderTaskList(list, state);
}

function renderTaskList(container, state) {
  let filteredTasks = [...state.tasks];

  if (state.filters.status !== "all") {
    filteredTasks = filteredTasks.filter((task) => task.status === state.filters.status);
  }

  if (state.filters.query) {
    const query = state.filters.query.toLowerCase();
    filteredTasks = filteredTasks.filter((task) => {
      const haystack = `${task.title} ${task.description}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  filteredTasks.sort((left, right) => left.deadline.localeCompare(right.deadline));

  if (filteredTasks.length === 0) {
    container.innerHTML = '<p class="empty">За вашим фільтром задач не знайдено.</p>';
    return;
  }

  container.innerHTML = filteredTasks.map((task) => taskCard(task)).join("");
}

function fillForm(form, task) {
  form.elements.title.value = task.title;
  form.elements.description.value = task.description;
  form.elements.category.value = task.category;
  form.elements.priority.value = task.priority;
  form.elements.deadline.value = task.deadline;
  form.elements.status.value = task.status;
}
