import { registerServiceWorker } from "../sw-register.js";
import {
  ANIM_DURATION,
  motivationalQuotes,
  placeholderTexts,
} from "./config/constants.js";

import { getTasks } from "./tasks/taskStore.js";

import {
  stopQuoteRotation,
  updateEmptyStateUI,
} from "./ui/feedbackUI.js";

import { renderTasks } from "./tasks/taskUI.js";

import {
  addTask,
  toggleComplete,
  togglePin,
  deleteTask,
  editTask,
  clearAllTasks,
} from "./tasks/taskManager.js";

import { initThemeManager } from "./ui/themeManager.js";

import {
  initOfflineBanner,
  showUpdateAvailableBanner,
} from "./ui/bannerUI.js";

// =================== APP BOOTSTRAP ===================
(() => {
  // =================== ELEMENT REFERENCES ===================
  const taskInput = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const taskList = document.getElementById("taskList");
  const clearAllBtn = document.getElementById("clearAllBtn");
  const toast = document.getElementById("toast");

  const themeToggle = document.getElementById("themeToggle");
  const colorThemeBtn = document.getElementById("colorThemeBtn");
  const colorWrapper = document.querySelector(".color-theme-wrapper");
  const fabColors = document.querySelectorAll(".fab-color");
  const appContainer = document.querySelector(".app-container");

  const emptyState = document.getElementById("emptyState");
  const fewTasksBanner = document.getElementById("fewTasksBanner");
  const quoteText = document.getElementById("quoteText");

  const offlineBanner = document.getElementById("offlineBanner");
  const closeBannerBtn = document.querySelector(".close-banner");

  let currentFilter = "all";

  taskInput.focus();

  // =================== PLACEHOLDER ROTATION ===================
  let placeholderIndex = 0;

  function rotatePlaceholder() {
    taskInput.classList.add("placeholder-hide");

    setTimeout(() => {
      taskInput.placeholder = placeholderTexts[placeholderIndex];
      placeholderIndex =
        (placeholderIndex + 1) % placeholderTexts.length;

      taskInput.classList.remove("placeholder-hide");
    }, 250);
  }

  setInterval(rotatePlaceholder, 3000);
  rotatePlaceholder();

  // =================== SHARED RENDER CONFIG ===================
  const getRenderConfig = () => ({
    taskList,
    clearAllBtn,
    emptyState,
    fewTasksBanner,
    quoteText,
    motivationalQuotes,
    // A getter, so delayed renders use the filter selected right now
    get currentFilter() {
      return currentFilter;
    },
    getTasksFn: getTasks,

    toggleComplete: (id) =>
      toggleComplete({
        id,
        taskList,
        toast,
        renderContext: getRenderConfig(),
      }),

    togglePin: (id) =>
      togglePin({
        id,
        taskList,
        toast,
        renderContext: getRenderConfig(),
      }),

    editTask: (id, oldText) =>
      editTask({
        id,
        oldText,
        taskList,
        toast,
        renderContext: getRenderConfig(),
      }),

    deleteTask: (id) =>
      deleteTask({
        id,
        taskList,
        toast,
        renderContext: getRenderConfig(),
      }),
  });

  // =================== SHARED HANDLER CONTEXT ===================
  const getHandlerContext = () => ({
    taskInput,
    addBtn,
    taskList,
    toast,
    renderContext: getRenderConfig(),
    animDuration: ANIM_DURATION,
  });

  // =================== THEME INIT ===================
  initThemeManager({
    themeToggle,
    colorThemeBtn,
    colorWrapper,
    fabColors,
    appContainer,
    updateEmptyStateUI,
    getTasks,
    getCurrentFilter: () => currentFilter,
  });

  // =================== BANNER INIT ===================
  initOfflineBanner({
    offlineBanner,
    closeBannerBtn,
  });

  // =================== FILTER ===================
  function setFilter(filter) {
    currentFilter = filter;

    document.querySelectorAll(".task-filters button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });

    renderTasks(getRenderConfig());

    updateEmptyStateUI(currentFilter, getTasks);
  }

  function submitTask() {
    if (!taskInput.value.trim()) return;

    // A new task is not completed or pinned, so these filters would hide it
    if (currentFilter === "completed" || currentFilter === "pinned") {
      setFilter("all");
    }

    addTask(getHandlerContext());
  }

  // =================== INPUT HANDLERS ===================
  taskInput.addEventListener("input", () => {
    addBtn.disabled = taskInput.value.trim() === "";
  });

  taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitTask();
  });

  addBtn.addEventListener("click", submitTask);

  clearAllBtn.addEventListener("click", () => {
    clearAllTasks({
      ...getHandlerContext(),
      onCleared: () => setFilter("all"),
    });
  });

  // =================== FILTER HANDLERS ===================
  document.querySelectorAll(".task-filters button").forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  // =================== SERVICE WORKER ===================
  registerServiceWorker(showUpdateAvailableBanner);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.ready.then((reg) => {
      reg.active?.postMessage("skipWaiting");
    });
  }

  // =================== INITIAL RENDER ===================
  addBtn.disabled = true;

  renderTasks(getRenderConfig());

  window.addEventListener("beforeunload", stopQuoteRotation);
})();