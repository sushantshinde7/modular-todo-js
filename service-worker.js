const CACHE_NAME = "todo-app-v11";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./favicon.ico",

  "./styles/styles.css",

  "./src/main.js",

  "./src/config/constants.js",

  "./src/utils/storage.js",

  "./src/tasks/taskLogic.js",
  "./src/tasks/taskStore.js",
  "./src/tasks/taskManager.js",
  "./src/tasks/taskUI.js",

  "./src/ui/themeManager.js",
  "./src/ui/feedbackUI.js",
  "./src/ui/bannerUI.js",
  "./src/ui/icons.js",

  "./sw-register.js",

// Empty State Assets
"./assets/no-task-dark.svg",
"./assets/no-task-light.svg",

"./assets/no-completed-dark.svg",
"./assets/no-completed-light.svg",

"./assets/no-pinned-dark.svg",
"./assets/no-pinned-light.svg",

"./assets/no-pending-dark.svg",
"./assets/no-pending-light.svg",

  // Icons
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/maskable-icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          // Only this app's old caches: github.io sites share one origin
          .filter((key) => key.startsWith("todo-app-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );

  self.clients.claim();
});

// Network first, falling back to the cache when offline
async function networkFirst(request) {
  try {
    const response = await fetch(request);

    // Never replace a good cached file with an error page.
    // "opaque" covers the cross-origin Google Fonts stylesheet.
    if (response.ok || response.type === "opaque") {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
    }

    return response;
  } catch {
    const cached = await caches.match(request);
    if (cached) return cached;

    // Any page address (such as ./?source=pwa) can use the cached page
    if (request.mode === "navigate") {
      const page = await caches.match("./index.html");
      if (page) return page;
    }

    return Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(networkFirst(event.request));
});