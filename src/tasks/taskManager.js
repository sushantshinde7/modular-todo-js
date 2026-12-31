import { getTasks, saveTasks, createId } from "./taskStore.js";
import { toggleTask, updateText, removeTask } from "./taskLogic.js";
import { renderTasks } from "./taskUI.js";
import { showToast } from "../ui/feedbackUI.js";

// Find a row by its task id, not by its position on screen
const findRow = (taskList, id) =>
  [...taskList.children].find((li) => li.dataset.id === id);

const findText = (li) => li?.querySelector("span:not(.task-number)");

export function addTask({ taskInput, addBtn, toast, renderContext }) {
  const text = taskInput.value.trim();
  if (!text) return;

  const tasks = getTasks();
  tasks.push({
    id: createId(),
    text,
    completed: false,
    isPinned: false,
  });

  saveTasks(tasks);

  taskInput.value = "";

  renderTasks({
    ...renderContext,
    mode: "add",
  });

  showToast(toast, "Task added!", "add");

  addBtn.disabled = true;
}

export function toggleComplete({ id, taskList, toast, renderContext }) {
  const tasks = toggleTask(getTasks(), id, "completed");
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  saveTasks(tasks);

  renderTasks(renderContext);

  // Replay the strike-through animation on the row that was just completed
  const span = findText(findRow(taskList, id));

  if (span && task.completed) {
    span.classList.remove("active");
    setTimeout(() => span.classList.add("active"), 20);
  }

  showToast(
    toast,
    task.completed
      ? "Task marked as completed!"
      : "Task marked as incomplete!",
    task.completed ? "complete" : "uncheck"
  );
}

export function togglePin({ id, taskList, toast, renderContext }) {
  // Remember where each task was, so it can slide to its new place
  const beforeRects = new Map(
    [...taskList.children].map((li) => [
      li.dataset.id,
      li.getBoundingClientRect(),
    ])
  );

  const tasks = toggleTask(getTasks(), id, "isPinned");
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  saveTasks(tasks);

  renderTasks(renderContext);

  [...taskList.children].forEach((li) => {
    const before = beforeRects.get(li.dataset.id);
    if (!before) return;

    const after = li.getBoundingClientRect();
    const dx = before.left - after.left;
    const dy = before.top - after.top;

    li.style.transform = `translate(${dx}px, ${dy}px)`;
    li.style.transition = "transform 0ms";

    requestAnimationFrame(() => {
      li.style.transform = "";
      li.style.transition = "transform 450ms cubic-bezier(.2,.8,.2,1)";
    });

    li.addEventListener(
      "transitionend",
      () => {
        li.style.transition = "";
      },
      { once: true }
    );
  });

  const pinBtn = findRow(taskList, id)?.querySelector(".pin-btn");

  if (pinBtn) {
    pinBtn.classList.add("pulse");
    setTimeout(() => pinBtn.classList.remove("pulse"), 380);
  }

  showToast(
    toast,
    task.isPinned ? "Task pinned!" : "Task unpinned!",
    task.isPinned ? "pin" : "unpin"
  );
}

export function deleteTask({ id, taskList, toast, renderContext }) {
  const tasks = getTasks();
  const remaining = removeTask(tasks, id);

  // Already deleted (for example, a double-click): do nothing
  if (remaining.length === tasks.length) return;

  saveTasks(remaining);

  findRow(taskList, id)?.classList.add("delete-animate");

  setTimeout(() => {
    renderTasks(renderContext);
    showToast(toast, "Task deleted!", "delete");
  }, 600);
}

export function editTask({ id, oldText, taskList, toast, renderContext }) {
  const span = findText(findRow(taskList, id));

  if (!span) return;

  const input = document.createElement("input");
  input.type = "text";
  input.value = oldText;
  input.className = "edit-input";

  span.replaceWith(input);

  input.focus();

  // Return focus to the Edit button only when finishing by keyboard
  let fromKeyboard = false;

  input.addEventListener("blur", () => {
    const newText = input.value.trim();
    const tasks = getTasks();
    const task = tasks.find((t) => t.id === id);

    // Render on the next tick: blur can fire while the list is being
    // redrawn, and drawing inside a draw duplicates rows
    const rerender = (extra) =>
      setTimeout(() => {
        renderTasks({ ...renderContext, ...extra });
        if (fromKeyboard) {
          findRow(taskList, id)?.querySelector(".edit-btn").focus();
        }
      }, 0);

    // The task was deleted while it was being edited
    if (!task) return;

    if (!newText) {
      showToast(toast, "Task cannot be empty!", "error");
      rerender();
      return;
    }

    // Nothing changed (or cancelled with Escape): no save, no message
    if (newText === task.text) {
      rerender();
      return;
    }

    saveTasks(updateText(tasks, id, newText));

    rerender({ mode: "edit", editId: id });

    showToast(toast, "Task updated!", "edit");
  });

  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== "Escape") return;

    if (e.key === "Escape") input.value = oldText;

    fromKeyboard = true;
    input.blur();
  });
}

export function clearAllTasks({
  taskList,
  toast,
  animDuration,
  onCleared,
}) {
  if (getTasks().length === 0) return;

  // Save first, so a task added during the animation is kept
  saveTasks([]);

  [...taskList.children].forEach((li) => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;

    li.style.setProperty("--x", `${randomX}px`);
    li.style.setProperty("--y", `${randomY}px`);

    li.classList.add("clear-animate");
  });

  setTimeout(() => {
    onCleared();
    showToast(toast, "All tasks cleared!", "clear");
  }, animDuration);
}