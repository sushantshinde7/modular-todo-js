import {
  updateVisualStates,
  startQuoteRotation,
  stopQuoteRotation,
} from "../ui/feedbackUI.js";
import { filterTasks, countTasks } from "./taskLogic.js";
import { renderIcons } from "../ui/icons.js";

export function updateFilterCounts(getTasksFn) {
  const counts = countTasks(getTasksFn());

  const labels = {
    all: "All",
    completed: "Completed",
    pending: "Pending",
    pinned: "Pinned",
  };

  Object.entries(labels).forEach(([filter, label]) => {
    const button = document.querySelector(`button[data-filter="${filter}"]`);

    if (button) {
      button.innerHTML = `${label} <span class="task-count">${counts[filter]}</span>`;
    }
  });
}

export function renderTasks({
  mode = "",
  editId = null,
  taskList,
  clearAllBtn,
  emptyState,
  fewTasksBanner,
  quoteText,
  motivationalQuotes,
  currentFilter,
  getTasksFn,
  toggleComplete,
  togglePin,
  editTask,
  deleteTask,
}) {
  taskList.innerHTML = "";

  const allTasks = getTasksFn();

  const filterBar = document.getElementById("taskFilters");

  if (filterBar) {
    filterBar.style.display = allTasks.length === 0 ? "none" : "flex";
  }

  const newestId = allTasks[allTasks.length - 1]?.id;

  const filteredTasks = filterTasks(allTasks, currentFilter);

  filteredTasks.forEach((task, sortedIndex) => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.dataset.id = task.id;

    if (mode === "add" && task.id === newestId) {
      li.classList.add("add-animate");
    }

    if (mode === "edit" && task.id === editId) {
      li.classList.add("edit-animate");
    }

    const numberSpan = document.createElement("span");
    numberSpan.className = "task-number";
    numberSpan.textContent = `${sortedIndex + 1}. `;
    li.appendChild(numberSpan);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () =>
      toggleComplete(task.id)
    );
    li.appendChild(checkbox);

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
      span.classList.add("completed", "active");
    }

    span.addEventListener("click", () =>
      toggleComplete(task.id)
    );

    li.appendChild(span);

    const pinBtn = document.createElement("button");
    pinBtn.className = "pin-btn";

    if (task.isPinned) {
      pinBtn.classList.add("pinned");
    }

    pinBtn.innerHTML = `<i data-lucide="${
      task.isPinned ? "pin" : "pin-off"
    }"></i>`;

    pinBtn.title = task.isPinned ? "Unpin Task" : "Pin Task";
    pinBtn.setAttribute("aria-label", pinBtn.title);

    pinBtn.addEventListener("click", () =>
      togglePin(task.id)
    );

    li.appendChild(pinBtn);

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.innerHTML = `<i data-lucide="pencil"></i>`;
    editBtn.title = "Edit Task";
    editBtn.setAttribute("aria-label", "Edit Task");

    editBtn.addEventListener("click", () =>
      editTask(task.id, task.text)
    );

    li.appendChild(editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = `<i data-lucide="trash-2"></i>`;
    deleteBtn.title = "Delete Task";
    deleteBtn.setAttribute("aria-label", "Delete Task");

    deleteBtn.addEventListener("click", () =>
      deleteTask(task.id)
    );

    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });

  updateVisualStates({
    taskList,
    emptyState,
    fewTasksBanner,
    clearAllBtn,
    currentFilter,
    getTasksFn,
    startQuoteRotationFn: startQuoteRotation,
    stopQuoteRotationFn: stopQuoteRotation,
    quoteText,
    motivationalQuotes,
  });

  updateFilterCounts(getTasksFn);

  renderIcons(taskList);

  if (mode === "edit" && editId) {
    const editedLi = [...taskList.children].find(
      (li) => li.dataset.id === editId
    );

    if (editedLi) {
      editedLi.classList.add("edit-saved");

      setTimeout(() => {
        editedLi.classList.remove("edit-saved");
      }, 700);
    }
  }
}