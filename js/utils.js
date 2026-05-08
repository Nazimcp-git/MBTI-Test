/**
 * Utility Functions
 * PDF export, URL sharing, dark mode, animations
 */

/** Export result as PDF using browser print dialog */
function exportPDF() {
  const el = document.getElementById("results-container");
  if (!el) return;

  // Add a print-friendly class
  document.body.classList.add("printing");

  // Small delay to let CSS apply
  setTimeout(() => {
    window.print();
    setTimeout(() => document.body.classList.remove("printing"), 500);
  }, 100);
}

/** Encode result into a shareable URL query string */
function encodeShareURL(result) {
  try {
    const payload = {
      t: result.type,
      d: Object.fromEntries(
        Object.entries(result.dimensions).map(([k, v]) => [k, [v.dominant, v.percentage]])
      ),
      ts: result.timestamp,
    };
    const encoded = btoa(encodeURIComponent(JSON.stringify(payload)));
    const url = new URL(window.location.href);
    url.hash = "";
    url.search = "";
    url.searchParams.set("r", encoded);
    return url.toString();
  } catch {
    return window.location.href;
  }
}

/** Decode result from URL query string */
function decodeShareURL() {
  try {
    const params = new URLSearchParams(window.location.search);
    const encoded = params.get("r");
    if (!encoded) return null;
    const decoded = JSON.parse(decodeURIComponent(atob(encoded)));
    // Reconstruct minimal result shape
    return {
      type: decoded.t,
      dimensions: Object.fromEntries(
        Object.entries(decoded.d).map(([k, [dominant, percentage]]) => [k, { dominant, percentage }])
      ),
      timestamp: decoded.ts,
      shared: true,
    };
  } catch {
    return null;
  }
}

/** Copy text to clipboard */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback
    const el = document.createElement("textarea");
    el.value = text;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  }
}

/** Toggle dark/light mode and persist preference */
function toggleTheme() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("mbti_adaptive_prefs", JSON.stringify({
    ...JSON.parse(localStorage.getItem("mbti_adaptive_prefs") || "{}"),
    theme: newTheme,
  }));
  return newTheme;
}

/** Apply saved theme on app load */
function applyStoredTheme() {
  try {
    const prefs = JSON.parse(localStorage.getItem("mbti_adaptive_prefs") || "{}");
    const theme = prefs.theme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch {
    document.documentElement.setAttribute("data-theme", "dark");
  }
}

/** Format seconds as human-readable string */
function formatDuration(seconds) {
  if (seconds < 60) return `${Math.round(seconds)}s`;
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}m ${s}s`;
}

/** Animate a number counting up */
function animateCounter(el, target, duration = 1200) {
  const start = performance.now();
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

/** Animate progress bar width */
function animateProgressBar(el, targetPct, delay = 0) {
  setTimeout(() => {
    el.style.width = targetPct + "%";
  }, delay);
}

/** Debounce a function */
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

export {
  exportPDF,
  encodeShareURL,
  decodeShareURL,
  copyToClipboard,
  toggleTheme,
  applyStoredTheme,
  formatDuration,
  animateCounter,
  animateProgressBar,
  debounce,
};
