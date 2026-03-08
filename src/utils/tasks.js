import { allowedPriorities, allowedStatuses } from "../constants.js";
import { addDays } from "./date.js";

export function nextStatus(status) {
  if (status === "todo") {
    return "doing";
  }
  if (status === "doing") {
    return "done";
  }
  return "todo";
}

export function normalizeTask(rawTask, fallbackDate = addDays(1)) {
  const task = rawTask ?? {};
  return {
    id: String(task.id || `task-${Date.now()}`),
    title: String(task.title || "Без назви"),
    description: String(task.description || ""),
    category: String(task.category || "Навчання"),
    priority: allowedPriorities.has(task.priority) ? task.priority : "medium",
    deadline: String(task.deadline || fallbackDate),
    status: allowedStatuses.has(task.status) ? task.status : "todo",
    createdAt: Number(task.createdAt || Date.now()),
    updatedAt: Number(task.updatedAt || Date.now()),
  };
}

export function buildTaskFromForm(formPayload, options = {}) {
  const now = Date.now();
  const editingId = options.editingId || null;
  const existingTask = options.existingTask || null;

  const title = String(formPayload.title || "").trim();
  const deadline = String(formPayload.deadline || "").trim();

  if (!title || !deadline) {
    return {
      task: null,
      error: "Заповніть обов'язкові поля: назва і дедлайн.",
    };
  }

  const priority = allowedPriorities.has(formPayload.priority)
    ? formPayload.priority
    : "medium";

  const status = allowedStatuses.has(formPayload.status)
    ? formPayload.status
    : "todo";

  return {
    task: {
      id: editingId || `task-${now}`,
      title,
      description: String(formPayload.description || "").trim(),
      category: String(formPayload.category || "Навчання"),
      priority,
      deadline,
      status,
      createdAt: existingTask?.createdAt || now,
      updatedAt: now,
    },
    error: null,
  };
}
