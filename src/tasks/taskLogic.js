// Pure task functions: no DOM and no storage, so they are easy to test.
// None of them change the list they are given.

export const toggleTask = (tasks, id, field) =>
  tasks.map((task) =>
    task.id === id ? { ...task, [field]: !task[field] } : task
  );

export const updateText = (tasks, id, text) =>
  tasks.map((task) => (task.id === id ? { ...task, text } : task));

export const removeTask = (tasks, id) =>
  tasks.filter((task) => task.id !== id);

const filters = {
  all: () => true,
  completed: (task) => task.completed,
  pending: (task) => !task.completed,
  pinned: (task) => task.isPinned,
};

// Tasks for one tab, pinned ones first (otherwise the order is kept)
export const filterTasks = (tasks, filter) =>
  tasks
    .filter(filters[filter] ?? filters.all)
    .sort((a, b) => b.isPinned - a.isPinned);

export const countTasks = (tasks) =>
  Object.fromEntries(
    Object.entries(filters).map(([name, matches]) => [
      name,
      tasks.filter(matches).length,
    ])
  );

const isTask = (item) =>
  typeof item?.text === "string" && item.text.trim() !== "";

// Drop unreadable items and fill in missing fields on loaded data
export const cleanTasks = (items, createId) =>
  items.filter(isTask).map((task) => ({
    ...task,
    id: typeof task.id === "string" && task.id ? task.id : createId(),
    completed: task.completed === true,
    isPinned: task.isPinned === true,
  }));