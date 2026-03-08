import { priorityLabels, statusLabels } from "../constants.js";
import { cloneTemplate } from "../dom.js";
import { barRow } from "./components.js";

export function renderStats(root, tasks) {
  const view = cloneTemplate("stats-template");
  root.replaceChildren(view);

  const total = tasks.length || 1;
  const statusCounts = {
    todo: tasks.filter((task) => task.status === "todo").length,
    doing: tasks.filter((task) => task.status === "doing").length,
    done: tasks.filter((task) => task.status === "done").length,
  };

  const priorityCounts = {
    high: tasks.filter((task) => task.priority === "high").length,
    medium: tasks.filter((task) => task.priority === "medium").length,
    low: tasks.filter((task) => task.priority === "low").length,
  };

  document.getElementById("status-bars").innerHTML = Object.entries(statusCounts)
    .map(([key, value]) => barRow(statusLabels[key], value, total, false))
    .join("");

  document.getElementById("priority-bars").innerHTML = Object.entries(priorityCounts)
    .map(([key, value]) => barRow(priorityLabels[key], value, total, true))
    .join("");
}
