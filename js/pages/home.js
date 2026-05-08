/**
 * Home Page — Landing screen
 */

import { navigate, App } from "../app.js";

export function renderHome(app) {
  const hasProgress = !!app.storage.loadProgress();
  const latestResult = app.storage.getLatestResult();
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";

  document.getElementById("app").innerHTML = `
    <nav class="navbar">
      <div class="navbar-brand">
        <span class="brand-icon">🧠</span>
        <span class="brand-text">MindType</span>
      </div>
      <div class="navbar-actions">
        ${latestResult ? `<button class="btn-ghost btn-sm" data-navigate="/results">My Result</button>` : ""}
        <button class="theme-btn" id="theme-toggle" aria-label="Toggle theme" title="Toggle theme">
          ${isDark
            ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
            : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`}
        </button>
      </div>
    </nav>

    <main class="home-page">
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-bg-orbs">
          <div class="orb orb-1"></div>
          <div class="orb orb-2"></div>
          <div class="orb orb-3"></div>
        </div>

        <div class="hero-content">
          <div class="hero-badge">
            <span class="badge-dot"></span>
            <span>Adaptive Intelligence · 100% Free · Privacy First</span>
          </div>

          <h1 class="hero-title">
            Discover Your<br>
            <span class="gradient-text">True Personality</span>
          </h1>

          <p class="hero-subtitle">
            An adaptive MBTI assessment that learns from your behavior —
            not just your answers. Analyzes response patterns, hesitation,
            and decision speed to reveal your authentic personality type.
          </p>

          <div class="hero-cta">
            ${hasProgress
              ? `<button class="btn-primary btn-xl" id="resume-btn">
                  <span>Resume Test</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
                <button class="btn-ghost btn-xl" id="new-test-btn">Start Fresh</button>`
              : `<button class="btn-primary btn-xl" id="start-btn">
                  <span>Begin Assessment</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>`}
          </div>

          <div class="hero-stats">
            <div class="stat-item">
              <span class="stat-number">16</span>
              <span class="stat-label">Personality Types</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-number">~8</span>
              <span class="stat-label">Min Assessment</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <span class="stat-number">0₹</span>
              <span class="stat-label">Zero Cost</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features-section">
        <div class="section-header">
          <h2>What Makes This Different</h2>
          <p>Beyond checkbox quizzes — behavioral intelligence meets personality science</p>
        </div>

        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon" style="--icon-color: #6C63FF;">⚡</div>
            <h3>Adaptive Questions</h3>
            <p>Each answer shapes the next question. The test adapts to your response patterns in real time, not a static 70-question list.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon" style="--icon-color: #00BCD4;">🎯</div>
            <h3>Behavioral Tracking</h3>
            <p>We measure <em>how</em> you answer — response time, hesitation, and answer changes — to build a richer psychological profile.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon" style="--icon-color: #4CAF50;">🔒</div>
            <h3>100% Private</h3>
            <p>Everything runs in your browser. Zero data leaves your device. No accounts, no tracking, no analytics — completely offline-capable.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon" style="--icon-color: #FF9800;">📊</div>
            <h3>Rich Dashboard</h3>
            <p>Visual charts, dimension breakdowns, cognitive function stacks, and personalized behavioral insights — all generated locally.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon" style="--icon-color: #E91E63;">💾</div>
            <h3>Resume Anytime</h3>
            <p>Your progress is automatically saved. Return hours later and pick up exactly where you left off — no account needed.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon" style="--icon-color: #FF5722;">🔗</div>
            <h3>Share Results</h3>
            <p>Share your personality result via a URL or export as a PDF — all encoded client-side, no server required.</p>
          </div>
        </div>
      </section>

      <!-- MBTI Overview -->
      <section class="mbti-overview">
        <div class="section-header">
          <h2>The Four Dimensions</h2>
          <p>MBTI measures four fundamental cognitive preferences</p>
        </div>
        <div class="dimensions-grid">
          <div class="dimension-card">
            <div class="dim-letters"><span class="dim-letter active">E</span><span class="dim-sep">/</span><span class="dim-letter">I</span></div>
            <h4>Energy Source</h4>
            <p><strong>Extroversion</strong> — gains energy from the outer world of people and action</p>
            <p><strong>Introversion</strong> — gains energy from the inner world of ideas and reflection</p>
          </div>
          <div class="dimension-card">
            <div class="dim-letters"><span class="dim-letter active">S</span><span class="dim-sep">/</span><span class="dim-letter">N</span></div>
            <h4>Information Gathering</h4>
            <p><strong>Sensing</strong> — focuses on concrete facts, details, and present reality</p>
            <p><strong>Intuition</strong> — focuses on patterns, possibilities, and future implications</p>
          </div>
          <div class="dimension-card">
            <div class="dim-letters"><span class="dim-letter active">T</span><span class="dim-sep">/</span><span class="dim-letter">F</span></div>
            <h4>Decision Making</h4>
            <p><strong>Thinking</strong> — decides through logical analysis and objective criteria</p>
            <p><strong>Feeling</strong> — decides through personal values and impact on people</p>
          </div>
          <div class="dimension-card">
            <div class="dim-letters"><span class="dim-letter active">J</span><span class="dim-sep">/</span><span class="dim-letter">P</span></div>
            <h4>Lifestyle Orientation</h4>
            <p><strong>Judging</strong> — prefers structure, planning, and decisive action</p>
            <p><strong>Perceiving</strong> — prefers flexibility, spontaneity, and keeping options open</p>
          </div>
        </div>
      </section>

      <!-- Disclaimer -->
      <section class="disclaimer">
        <div class="disclaimer-card">
          <span class="disclaimer-icon">⚠️</span>
          <div>
            <strong>Ethical Disclaimer</strong>
            <p>This assessment is for self-reflection and personal growth only. Results are indicative and not a clinical diagnosis. MBTI is a psychological framework, not a scientific measurement tool. Consult a qualified mental health professional for clinical evaluation.</p>
          </div>
        </div>
      </section>

      <footer class="home-footer">
        <p>Built with ❤️ · 100% Open Source · Zero Cost · Privacy First</p>
        <p class="footer-sub">All processing happens locally in your browser. Nothing is sent to any server.</p>
      </footer>
    </main>
  `;

  // Event listeners
  const startBtn = document.getElementById("start-btn");
  const resumeBtn = document.getElementById("resume-btn");
  const newTestBtn = document.getElementById("new-test-btn");

  if (startBtn) startBtn.addEventListener("click", () => navigate("/test"));
  if (resumeBtn) resumeBtn.addEventListener("click", () => navigate("/test"));
  if (newTestBtn) {
    newTestBtn.addEventListener("click", () => {
      app.storage.clearProgress();
      navigate("/test");
    });
  }

  // Animate hero entrance
  setTimeout(() => {
    document.querySelector(".hero-content")?.classList.add("visible");
  }, 50);
}
