export const createId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export const saveTasks = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

export const getTasks = () => {
  try {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Tasks saved by older versions have no id: add one and save once
    let changed = false;

    tasks.forEach((task) => {
      if (task && !task.id) {
        task.id = createId();
        changed = true;
      }
    });

    if (changed) saveTasks(tasks);

    return tasks;
  } catch {
    return [];
  }
};