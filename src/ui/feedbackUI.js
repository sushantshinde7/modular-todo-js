import { hasUnsavedChanges } from "../tasks/taskStore.js";

let toastTimeout;
let quoteInterval;
let quoteIndex = 0;

export const showToast = (toast, msg, type = "") => {
  // Never report success for a change that was not saved
  if (hasUnsavedChanges()) {
    msg = "Not saved: browser storage is full or blocked";
    type = "error";
  }

  toast.textContent = msg;
  toast.className = `toast show${type ? ` toast-${type}` : ""}`;

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.className = "toast";
  }, 2000);
};

export const startQuoteRotation = (
  quoteText,
  motivationalQuotes
) => {
  clearInterval(quoteInterval);

  quoteText.textContent = motivationalQuotes[quoteIndex];

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  quoteInterval = setInterval(() => {
    quoteText.classList.add("fade-out");

    setTimeout(() => {
      quoteIndex =
        (quoteIndex + 1) % motivationalQuotes.length;

      quoteText.textContent =
        motivationalQuotes[quoteIndex];

      quoteText.classList.remove("fade-out");
    }, 500);
  }, 5000);
};

export const stopQuoteRotation = () => {
  clearInterval(quoteInterval);
  quoteInterval = null;
};

// Image name and description for each tab's empty view
const EMPTY_STATES = {
  all: ["no-task", "No tasks yet"],
  completed: ["no-completed", "No completed tasks"],
  pending: ["no-pending", "No pending tasks"],
  pinned: ["no-pinned", "No pinned tasks"],
};

export function updateEmptyStateUI(currentFilter) {
  const image = document.getElementById("emptyStateImg");
  if (!image) return;

  const [name, description] = EMPTY_STATES[currentFilter];
  const theme = document.body.classList.contains("dark-mode")
    ? "dark"
    : "light";

  image.src = `assets/${name}-${theme}.svg`;
  image.alt = description;
}

export function updateVisualStates({
  taskList,
  emptyState,
  fewTasksBanner,
  clearAllBtn,
  currentFilter,
  getTasksFn,
  startQuoteRotationFn,
  stopQuoteRotationFn,
  quoteText,
  motivationalQuotes,
}) {
  const count = taskList.children.length;

  if (count === 0) {
    emptyState.style.display = "block";
    fewTasksBanner.style.display = "none";
    taskList.style.display = "none";
    clearAllBtn.style.display = "none";

    updateEmptyStateUI(currentFilter);

    stopQuoteRotationFn();
    return;
  }

  emptyState.style.display = "none";
  taskList.style.display = "block";
  clearAllBtn.style.display = "inline-block";

  if (count <= 3) {
    fewTasksBanner.style.display = "block";

    startQuoteRotationFn(
      quoteText,
      motivationalQuotes
    );
  } else {
    fewTasksBanner.style.display = "none";

    stopQuoteRotationFn();
  }
}