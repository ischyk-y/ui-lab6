import { createDemoTasks } from "../data/demoTasks.js";
import { normalizeTask } from "../utils/tasks.js";

export function loadTasks(storageKey) {
  const fallback = createDemoTasks();

  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      localStorage.setItem(storageKey, JSON.stringify(fallback));
      return fallback;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      localStorage.setItem(storageKey, JSON.stringify(fallback));
      return fallback;
    }

    const normalized = parsed.map((task) => normalizeTask(task));
    localStorage.setItem(storageKey, JSON.stringify(normalized));
    return normalized;
  } catch (error) {
    console.warn("Помилка читання localStorage, використовую демо-дані", error);
    localStorage.setItem(storageKey, JSON.stringify(fallback));
    return fallback;
  }
}

export function persistTasks(storageKey, tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}
