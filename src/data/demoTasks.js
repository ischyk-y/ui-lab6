import { addDays } from "../utils/date.js";

export function createDemoTasks(baseNow = Date.now()) {
  return [
    {
      id: "demo-1",
      title: "Підготувати конспект з веб-технологій",
      description: "Коротко виписати ключові поняття SPA та routing",
      category: "Навчання",
      priority: "high",
      deadline: addDays(2),
      status: "doing",
      createdAt: baseNow - 2 * 60 * 60 * 1000,
      updatedAt: baseNow - 2 * 60 * 60 * 1000,
    },
    {
      id: "demo-2",
      title: "Оновити резюме",
      description: "Додати розділ про pet-проєкти",
      category: "Особисте",
      priority: "medium",
      deadline: addDays(5),
      status: "todo",
      createdAt: baseNow - 6 * 60 * 60 * 1000,
      updatedAt: baseNow - 6 * 60 * 60 * 1000,
    },
  ];
}
