import { DEFAULT_ROUTE, STORAGE_KEY } from "./constants.js";
import { setActiveTab } from "./dom.js";
import { ensureInitialRoute, parseRoute } from "./router.js";
import { loadTasks, persistTasks } from "./services/storage.js";
import { buildTaskFromForm, nextStatus } from "./utils/tasks.js";
import { renderAbout } from "./views/about.js";
import { renderDashboard } from "./views/dashboard.js";
import { renderStats } from "./views/stats.js";
import { renderTasks } from "./views/tasks.js";

const root = document.getElementById("app");

const state = {
  route: DEFAULT_ROUTE,
  tasks: loadTasks(STORAGE_KEY),
  filters: {
    query: "",
    status: "all",
  },
  editingId: null,
};

init();

function init() {
  ensureInitialRoute();
  window.addEventListener("hashchange", onRouteChange);
  onRouteChange();
}

function onRouteChange() {
  state.route = parseRoute(location.hash);
  renderCurrentRoute();
}

function renderCurrentRoute() {
  setActiveTab(state.route);

  if (state.route === "dashboard") {
    renderDashboard(root, state.tasks);
    return;
  }

  if (state.route === "tasks") {
    renderTasks(root, state, {
      refresh: renderCurrentRoute,
      onFormSubmit,
      onResetEdit,
      onQueryChange,
      onStatusFilterChange,
      onStartEdit,
      onDelete,
      onToggle,
    });
    return;
  }

  if (state.route === "stats") {
    renderStats(root, state.tasks);
    return;
  }

  renderAbout(root);
}

function onFormSubmit(formElement) {
  const formPayload = Object.fromEntries(new FormData(formElement).entries());
  const editingTask = state.editingId
    ? state.tasks.find((task) => task.id === state.editingId) || null
    : null;

  const { task, error } = buildTaskFromForm(formPayload, {
    editingId: state.editingId,
    existingTask: editingTask,
  });

  if (error) {
    return { ok: false, error };
  }

  if (state.editingId) {
    state.tasks = state.tasks.map((entry) => (entry.id === state.editingId ? task : entry));
  } else {
    state.tasks = [task, ...state.tasks];
  }

  state.editingId = null;
  persistState();

  return { ok: true, error: null };
}

function onResetEdit() {
  state.editingId = null;
}

function onQueryChange(query) {
  state.filters.query = query.trim().toLowerCase();
}

function onStatusFilterChange(status) {
  state.filters.status = status;
}

function onStartEdit(taskId) {
  const taskExists = state.tasks.some((task) => task.id === taskId);
  if (taskExists) {
    state.editingId = taskId;
  }
}

function onDelete(taskId) {
  const task = state.tasks.find((entry) => entry.id === taskId);
  if (!task) {
    return false;
  }

  const approved = confirm(`Видалити задачу «${task.title}»?`);
  if (!approved) {
    return false;
  }

  state.tasks = state.tasks.filter((entry) => entry.id !== taskId);
  if (state.editingId === taskId) {
    state.editingId = null;
  }
  persistState();

  return true;
}

function onToggle(taskId) {
  const task = state.tasks.find((entry) => entry.id === taskId);
  if (!task) {
    return false;
  }

  task.status = nextStatus(task.status);
  task.updatedAt = Date.now();
  persistState();

  return true;
}

function persistState() {
  persistTasks(STORAGE_KEY, state.tasks);
}
