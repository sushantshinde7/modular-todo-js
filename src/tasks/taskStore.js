import { readItem, writeItem } from "../utils/storage.js";
import { cleanTasks } from "./taskLogic.js";

const TASKS_KEY = "tasks";
const BACKUP_KEY = "tasks_backup";

// Holds the list only while the browser refuses to save it
let unsavedTasks = null;

export const createId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export const hasUnsavedChanges = () => unsavedTasks !== null;

const copy = (tasks) => tasks.map((task) => ({ ...task }));

export const saveTasks = (tasks) => {
  const saved = writeItem(TASKS_KEY, JSON.stringify(tasks));
  unsavedTasks = saved ? null : copy(tasks);
};

const parse = (raw) => {
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
};

export const getTasks = () => {
  if (unsavedTasks) return copy(unsavedTasks);

  const raw = readItem(TASKS_KEY);
  if (raw === null) return [];

  const data = parse(raw);
  const items = Array.isArray(data) ? data : [];
  const tasks = cleanTasks(items, createId);

  // Something is unreadable: keep a copy of the original before replacing it
  if (!Array.isArray(data) || tasks.length !== items.length) {
    writeItem(BACKUP_KEY, raw);
  }

  // Save once if anything was repaired (including ids for old tasks)
  if (JSON.stringify(tasks) !== raw) saveTasks(tasks);

  return tasks;
};