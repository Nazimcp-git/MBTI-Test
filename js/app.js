/**
 * Main Application — SPA Router & State Orchestrator
 */

import { applyStoredTheme, toggleTheme, decodeShareURL } from "./utils.js";
import StorageManager from "./storage.js";
import { renderHome } from "./pages/home.js";
import { renderTest } from "./pages/test.js";
import { renderResults } from "./pages/results.js";

// ─── Global App State ─────────────────────────────────────────────────────────

const App = {
  storage: new StorageManager(),
  currentRoute: null,
  testState: null, // active engine + tracker during test
};

// ─── SPA Router ───────────────────────────────────────────────────────────────

const routes = {
  "/": () => renderHome(App),
  "/test": () => renderTest(App),
  "/results": () => renderResults(App),
};

function navigate(path, replace = false) {
  if (replace) {
    history.replaceState({ path }, "", path);
  } else {
    history.pushState({ path }, "", path);
  }
  render(path);
}

function render(path) {
  App.currentRoute = path;
  const handler = routes[path] || routes["/"];
  const app = document.getElementById("app");

  // Fade out
  app.style.opacity = "0";
  app.style.transform = "translateY(8px)";

  setTimeout(() => {
    app.innerHTML = "";
    handler();
    // Fade in
    requestAnimationFrame(() => {
      app.style.opacity = "1";
      app.style.transform = "translateY(0)";
    });
  }, 180);
}

// ─── Initialization ───────────────────────────────────────────────────────────

function init() {
  applyStoredTheme();

  // Check for shared result in URL
  const shared = decodeShareURL();
  if (shared) {
    App.sharedResult = shared;
    navigate("/results", true);
    return;
  }

  // Handle browser navigation (back/forward)
  window.addEventListener("popstate", (e) => {
    const path = e.state?.path || "/";
    render(path);
  });

  // Initial render based on current URL
  const path = window.location.pathname;
  const validRoutes = Object.keys(routes);
  render(validRoutes.includes(path) ? path : "/");

  // Theme toggle button (rendered by navbar in each page)
  document.addEventListener("click", (e) => {
    if (e.target.closest("#theme-toggle")) {
      const newTheme = toggleTheme();
      const btn = document.getElementById("theme-toggle");
      if (btn) {
        btn.setAttribute("aria-label", `Switch to ${newTheme === "dark" ? "light" : "dark"} mode`);
        btn.innerHTML = newTheme === "dark"
          ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
          : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
      }
    }

    // SPA navigation links
    const navLink = e.target.closest("[data-navigate]");
    if (navLink) {
      e.preventDefault();
      navigate(navLink.getAttribute("data-navigate"));
    }
  });
}

// Export navigate so pages can use it
export { navigate, App };

// Bootstrap
document.addEventListener("DOMContentLoaded", init);
