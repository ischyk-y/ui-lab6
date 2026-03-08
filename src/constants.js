export const STORAGE_KEY = "lab6_spa_tasks_v1";
export const DEFAULT_ROUTE = "dashboard";

export const ROUTES = ["dashboard", "tasks", "stats", "about"];

export const statusLabels = {
  todo: "Заплановано",
  doing: "У процесі",
  done: "Виконано",
};

export const priorityLabels = {
  high: "Високий",
  medium: "Середній",
  low: "Низький",
};

export const allowedStatuses = new Set(Object.keys(statusLabels));
export const allowedPriorities = new Set(Object.keys(priorityLabels));
