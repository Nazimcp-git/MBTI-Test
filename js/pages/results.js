/**
 * Results Page — Data Visualization and Insights
 */

import { navigate } from "../app.js";
import { TYPE_PROFILES } from "../insights.js";
import { encodeShareURL } from "../utils.js";

export function renderResults(app) {
  const result = app.testResult || app.storage.getLatestResult();
  
  if (!result) {
    navigate("/");
    return;
  }

  const { type, dimensions, sessionStats } = result;
  const profile = TYPE_PROFILES[type] || { name: "Unknown Type", tagline: "Insight not found.", core: "", strengths: [], challenges: [], careers: [] };
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";

  document.getElementById("app").innerHTML = `
    <nav class="navbar">
      <div class="navbar-brand" data-navigate="/">
        <span class="brand-icon" style="cursor: pointer;">🧠</span>
        <span class="brand-text" style="cursor: pointer;">MindType</span>
      </div>
      <div class="navbar-actions">
        <button class="btn-ghost btn-sm" id="retake-btn">Retake Test</button>
        <button class="theme-btn" id="theme-toggle" aria-label="Toggle theme">
          ${isDark
            ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
            : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`}
        </button>
      </div>
    </nav>

    <main class="results-page fade-in">
      <header class="results-hero">
        <div class="type-badge fade-in-up" style="animation-delay: 0.1s;">Your Personality Type</div>
        <h1 class="type-title fade-in-up" style="animation-delay: 0.2s;">
          <span class="gradient-text type-acronym">${type}</span>
        </h1>
        <h2 class="type-subtitle fade-in-up" style="animation-delay: 0.3s;">
          "${profile.name}: ${profile.tagline}"
        </h2>
        <p class="type-description fade-in-up" style="animation-delay: 0.4s;">
          ${profile.core}
        </p>
        
        <div class="results-actions fade-in-up" style="animation-delay: 0.5s;">
          <button class="btn-primary" id="share-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            Share Result
          </button>
        </div>
      </header>

      <div class="results-grid fade-in-up" style="animation-delay: 0.6s;">
        <!-- Dimensions Breakdown -->
        <section class="results-card dimensions-card">
          <h3>Trait Breakdown</h3>
          <div class="dimensions-list">
            ${renderDimensionBar("EI", "Extraversion", "Introversion", dimensions.EI)}
            ${renderDimensionBar("SN", "Intuition", "Sensing", dimensions.SN)}
            ${renderDimensionBar("TF", "Thinking", "Feeling", dimensions.TF)}
            ${renderDimensionBar("JP", "Judging", "Perceiving", dimensions.JP)}
          </div>
        </section>

        <!-- Careers & Insights -->
        <div class="insights-column">
          <section class="results-card traits-card">
            <h3>Top Careers</h3>
            <div class="traits-wrap">
              ${profile.careers.map(career => `<span class="trait-tag">${career}</span>`).join("")}
            </div>
          </section>

          <section class="results-card details-card">
            <div class="details-split">
              <div>
                <h4 class="text-success">Strengths</h4>
                <ul class="clean-list">
                  ${profile.strengths.map(s => `<li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>${s}</li>`).join("")}
                </ul>
              </div>
              <div>
                <h4 class="text-warning">Blind Spots</h4>
                <ul class="clean-list">
                  ${profile.challenges.map(w => `<li><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>${w}</li>`).join("")}
                </ul>
              </div>
            </div>
          </section>

          <!-- Behavioral Stats -->
          ${sessionStats ? `
            <section class="results-card behavior-card">
              <h3>Behavioral Analysis</h3>
              <p class="text-muted">How you took the test</p>
              <div class="stats-grid">
                <div class="stat-box">
                  <span class="stat-val">${sessionStats.avgResponseTime}s</span>
                  <span class="stat-lbl">Avg Response Time</span>
                </div>
                <div class="stat-box">
                  <span class="stat-val">${sessionStats.totalChanges}</span>
                  <span class="stat-lbl">Answers Changed</span>
                </div>
              </div>
            </section>
          ` : ""}
        </div>
      </div>
    </main>
  `;

  // Event Listeners
  document.getElementById("retake-btn")?.addEventListener("click", () => {
    if (confirm("Are you sure you want to discard this result and retake the test?")) {
      app.storage.clearProgress();
      navigate("/test");
    }
  });

  document.getElementById("share-btn")?.addEventListener("click", () => {
    const url = encodeShareURL(result);
    navigator.clipboard.writeText(url).then(() => {
      const btn = document.getElementById("share-btn");
      const originalText = btn.innerHTML;
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Copied Link!`;
      setTimeout(() => { btn.innerHTML = originalText; }, 2000);
    }).catch(err => {
      console.error("Failed to copy text: ", err);
      prompt("Copy this link to share your result:", url);
    });
  });
  
  // Trigger animations for bars
  setTimeout(() => {
    document.querySelectorAll('.dimension-fill').forEach(bar => {
      const targetWidth = bar.getAttribute('data-width');
      bar.style.width = targetWidth;
    });
  }, 100);
}

function renderDimensionBar(dimId, leftLabel, rightLabel, dimData) {
  // Determine if it leans left or right
  const isLeft = dimData.dominant === leftLabel[0];
  const percentage = dimData.percentage;
  const fillLeft = isLeft ? percentage : 100 - percentage;
  const fillRight = isLeft ? 100 - percentage : percentage;
  
  const dimColors = { EI: "#6C63FF", SN: "#00BCD4", TF: "#4CAF50", JP: "#FF9800" };
  const color = dimColors[dimId] || "#6C63FF";

  return `
    <div class="dimension-row">
      <div class="dim-header">
        <span class="${isLeft ? 'dim-strong-text' : 'dim-weak-text'}">${leftLabel}</span>
        <span class="${!isLeft ? 'dim-strong-text' : 'dim-weak-text'}">${rightLabel}</span>
      </div>
      <div class="dim-bar-container">
        <div class="dim-bar-left">
          <div class="dimension-fill" style="background: ${color};" data-width="${fillLeft}%"></div>
        </div>
        <div class="dim-center-marker"></div>
        <div class="dim-bar-right">
          <div class="dimension-fill" style="background: ${color};" data-width="${fillRight}%"></div>
        </div>
      </div>
      <div class="dim-percentages">
        <span class="${isLeft ? 'dim-strong-text' : 'dim-weak-text'}">${fillLeft}%</span>
        <span class="${!isLeft ? 'dim-strong-text' : 'dim-weak-text'}">${fillRight}%</span>
      </div>
    </div>
  `;
}
