/**
 * Test Page — Adaptive Question Flow
 */

import { navigate, App } from "../app.js";
import AdaptiveEngine from "../engine.js";
import BehaviorTracker from "../tracker.js";

let engine = null;
let tracker = null;
let currentQuestion = null;
let selectedAnswer = null;

export function renderTest(app) {
  // Initialize or restore
  tracker = new BehaviorTracker();
  engine = new AdaptiveEngine(tracker);

  const saved = app.storage.loadProgress();
  if (saved) {
    engine.restore(saved.engineState);
    // Note: tracker fresh for this session, historical data not restored
  }

  const isDark = document.documentElement.getAttribute("data-theme") === "dark";

  document.getElementById("app").innerHTML = `
    <nav class="navbar navbar-test">
      <button class="btn-ghost btn-sm" id="exit-test-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Exit
      </button>
      <div class="navbar-brand">
        <span class="brand-icon">🧠</span>
        <span class="brand-text">MindType</span>
      </div>
      <button class="theme-btn" id="theme-toggle" aria-label="Toggle theme">
        ${isDark
          ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
          : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`}
      </button>
    </nav>

    <main class="test-page">
      <div class="test-container">
        <!-- Progress Bar -->
        <div class="progress-header">
          <div class="progress-info">
            <span class="progress-label" id="progress-label">Question 1</span>
            <span class="progress-pct" id="progress-pct">0%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" id="progress-fill" style="width: 0%"></div>
          </div>
          <div class="dimension-indicators">
            <span class="dim-badge" id="dim-EI" title="Energy Orientation">E/I</span>
            <span class="dim-badge" id="dim-SN" title="Information Gathering">S/N</span>
            <span class="dim-badge" id="dim-TF" title="Decision Making">T/F</span>
            <span class="dim-badge" id="dim-JP" title="Lifestyle">J/P</span>
          </div>
        </div>

        <!-- Question Card -->
        <div class="question-card" id="question-card">
          <div class="question-dimension-tag" id="q-dimension-tag"></div>
          <div class="question-number" id="q-number"></div>
          <h2 class="question-text" id="q-text"></h2>

          <div class="options-container" id="options-container"></div>

          <button class="btn-primary btn-next" id="next-btn" disabled>
            <span id="next-btn-label">Next Question</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>

        <!-- Behavioral Feedback -->
        <div class="behavior-pulse" id="behavior-pulse"></div>
      </div>
    </main>
  `;

  // Events
  document.getElementById("exit-test-btn").addEventListener("click", () => {
    if (confirm("Exit test? Your progress is saved and you can resume later.")) {
      saveProgress(app);
      navigate("/");
    }
  });

  // Load first question
  loadNextQuestion(app);
}

function loadNextQuestion(app) {
  if (engine.isComplete()) {
    finishTest(app);
    return;
  }

  currentQuestion = engine.nextQuestion();
  if (!currentQuestion) {
    finishTest(app);
    return;
  }

  selectedAnswer = null;
  tracker.startQuestion(currentQuestion.id);
  renderQuestion(currentQuestion, engine.answeredCount + 1, app);
  updateProgress();
}

function renderQuestion(question, num, app) {
  const card = document.getElementById("question-card");
  const dimLabels = { EI: "Energy", SN: "Perception", TF: "Judgment", JP: "Structure" };
  const dimColors = { EI: "#6C63FF", SN: "#00BCD4", TF: "#4CAF50", JP: "#FF9800" };

  // Animate card out then back in
  card.classList.remove("card-visible");

  setTimeout(() => {
    // Dimension tag
    document.getElementById("q-dimension-tag").textContent = dimLabels[question.dimension] || question.dimension;
    document.getElementById("q-dimension-tag").style.setProperty("--dim-color", dimColors[question.dimension] || "#6C63FF");

    // Question number
    document.getElementById("q-number").textContent = `Q${num}`;

    // Question text
    document.getElementById("q-text").textContent = question.text;

    // Options
    const container = document.getElementById("options-container");
    container.innerHTML = question.options.map((opt, i) => `
      <button class="option-btn" data-index="${i}" data-value="${opt.value}" data-label="${opt.label}">
        <span class="option-letter">${opt.label}</span>
        <span class="option-text">${opt.text}</span>
        <span class="option-check">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
        </span>
      </button>
    `).join("");

    // Option click handlers
    container.querySelectorAll(".option-btn").forEach(btn => {
      btn.addEventListener("click", () => selectOption(btn, question));
    });

    // Reset next button
    const nextBtn = document.getElementById("next-btn");
    nextBtn.disabled = true;
    nextBtn.id = "next-btn";

    // Next / Finish button
    nextBtn.onclick = null;
    nextBtn.addEventListener("click", () => confirmAnswer(app), { once: true });

    card.classList.add("card-visible");
  }, 200);
}

function selectOption(btn, question) {
  const container = document.getElementById("options-container");

  // Deselect all
  container.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");

  const answer = {
    label: btn.dataset.label,
    value: parseFloat(btn.dataset.value),
  };

  tracker.recordAnswer(question.id, answer.label);
  selectedAnswer = answer;

  // Enable next
  document.getElementById("next-btn").disabled = false;

  // Show behavioral pulse
  showBehaviorPulse(question);
}

function showBehaviorPulse(question) {
  const el = document.getElementById("behavior-pulse");
  const { responseTime } = tracker.getBehavioralModifiers(question.id);
  const rt = tracker.data[question.id]?.responseTime || (Date.now() - tracker.questionStart) / 1000;

  let msg = "";
  if (rt < 3) msg = "⚡ Quick decision";
  else if (rt < 8) msg = "✅ Thoughtful response";
  else msg = "🔍 Deep reflection";

  el.textContent = msg;
  el.classList.add("pulse-visible");
  setTimeout(() => el.classList.remove("pulse-visible"), 2000);
}

function confirmAnswer(app) {
  if (!selectedAnswer || !currentQuestion) return;

  tracker.finishQuestion(currentQuestion.id);
  engine.submitAnswer(currentQuestion, selectedAnswer);

  // Update dimension badges
  updateDimBadges();
  saveProgress(app);

  // Check if complete
  if (engine.isComplete() || !engine.nextQuestion()) {
    finishTest(app);
    return;
  }

  // Load next
  setTimeout(() => loadNextQuestion(app), 150);
}

function updateProgress() {
  const pct = engine.progressPercent;
  const num = engine.answeredCount + 1;

  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("progress-pct").textContent = pct + "%";
  document.getElementById("progress-label").textContent = `Question ${num}`;

  const nextBtn = document.getElementById("next-btn");
  if (nextBtn) {
    // Check if near end
    const label = document.getElementById("next-btn-label");
    if (label) label.textContent = pct >= 90 ? "See Results" : "Next Question";
  }
}

function updateDimBadges() {
  const { scores } = engine;
  const dimMap = { EI: "EI", SN: "SN", TF: "TF", JP: "JP" };
  for (const [dim] of Object.entries(dimMap)) {
    const badge = document.getElementById(`dim-${dim}`);
    if (!badge) continue;
    const score = scores[dim];
    if (Math.abs(score) > 1) {
      badge.classList.add("dim-active");
    }
    if (Math.abs(score) > 4) {
      badge.classList.add("dim-strong");
    }
  }
}

function saveProgress(app) {
  app.storage.saveProgress({
    engineState: engine.serialize(),
    timestamp: Date.now(),
  });
}

function finishTest(app) {
  tracker.finishQuestion(currentQuestion?.id);
  const result = engine.computeResult();

  // Save result
  app.storage.saveResult(result);
  app.storage.clearProgress();

  // Store in app state for results page
  app.testResult = result;

  // Clean up tracker
  tracker.destroy();

  // Navigate to results
  navigate("/results");
}
