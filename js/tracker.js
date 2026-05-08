/**
 * Behavioral Intelligence Tracker
 * Tracks: response time, answer changes, session timing, interaction patterns
 * 100% local — no external analytics
 */

class BehaviorTracker {
  constructor() {
    this.sessionStart = Date.now();
    this.questionStart = null;
    this.currentQuestionId = null;
    this.data = {}; // keyed by questionId
    this.totalChanges = 0;
    this.totalPauses = 0; // pauses > 5s
    this._idleTimer = null;
    this._boundVisibility = this._onVisibilityChange.bind(this);
    document.addEventListener("visibilitychange", this._boundVisibility);
  }

  /** Call when a new question is displayed */
  startQuestion(questionId) {
    this.currentQuestionId = questionId;
    this.questionStart = Date.now();
    this.data[questionId] = {
      responseTime: null,
      changed: false,
      changeCount: 0,
      firstAnswer: null,
      finalAnswer: null,
      idlePauses: 0,
    };
    this._resetIdle();
  }

  /** Call each time the user selects an option */
  recordAnswer(questionId, answer) {
    if (!this.data[questionId]) return;
    const entry = this.data[questionId];

    if (entry.firstAnswer === null) {
      entry.firstAnswer = answer;
    } else if (entry.finalAnswer !== answer) {
      entry.changed = true;
      entry.changeCount++;
      this.totalChanges++;
    }
    entry.finalAnswer = answer;
  }

  /** Call when the user confirms an answer and moves to the next question */
  finishQuestion(questionId) {
    if (!this.data[questionId] || this.questionStart === null) return;
    const entry = this.data[questionId];
    entry.responseTime = (Date.now() - this.questionStart) / 1000; // in seconds
    this._resetIdle(true);
  }

  /** Returns behavioral modifier for scoring */
  getBehavioralModifiers(questionId) {
    const entry = this.data[questionId];
    if (!entry) return { hesitancyMod: 0, speedMod: 0 };

    const rt = entry.responseTime || 5;
    const changed = entry.changed;

    // Speed modifier: very fast = slight boost to surface answer; very slow = signal of deeper conflict
    let speedMod = 0;
    if (rt < 3) speedMod = 0.15;       // very quick — decisive
    else if (rt < 8) speedMod = 0;      // normal
    else if (rt < 20) speedMod = -0.1;  // slow — uncertain
    else speedMod = -0.2;               // very slow — strong internal conflict

    // Hesitancy modifier: answer changes reduce confidence
    let hesitancyMod = changed ? -0.15 * Math.min(entry.changeCount, 3) : 0;

    return { hesitancyMod, speedMod, responseTime: rt, changed };
  }

  /** Aggregate session statistics */
  getSessionStats() {
    const elapsed = (Date.now() - this.sessionStart) / 1000;
    const answered = Object.values(this.data).filter(d => d.responseTime !== null);
    const avgResponseTime = answered.length
      ? answered.reduce((s, d) => s + d.responseTime, 0) / answered.length
      : 0;
    const totalChanges = answered.reduce((s, d) => s + d.changeCount, 0);

    return {
      sessionDuration: elapsed,
      avgResponseTime: +avgResponseTime.toFixed(2),
      totalChanges,
      totalIdlePauses: this.totalPauses,
      decisiveness: this._decisiveness(avgResponseTime, totalChanges),
      reflectiveness: this._reflectiveness(avgResponseTime),
    };
  }

  _decisiveness(avgRT, changes) {
    // 0-100 score: fast + no changes = 100
    const rtScore = Math.max(0, 100 - avgRT * 3);
    const changeScore = Math.max(0, 100 - changes * 20);
    return Math.round((rtScore + changeScore) / 2);
  }

  _reflectiveness(avgRT) {
    // Higher response time = more reflective
    return Math.min(100, Math.round(avgRT * 3.5));
  }

  _resetIdle(stop = false) {
    if (this._idleTimer) clearTimeout(this._idleTimer);
    if (stop) return;
    this._idleTimer = setTimeout(() => {
      if (this.currentQuestionId && this.data[this.currentQuestionId]) {
        this.data[this.currentQuestionId].idlePauses++;
        this.totalPauses++;
      }
      this._resetIdle(); // keep counting
    }, 5000);
  }

  _onVisibilityChange() {
    if (document.hidden) {
      this._resetIdle(true);
    } else {
      this._resetIdle();
    }
  }

  destroy() {
    document.removeEventListener("visibilitychange", this._boundVisibility);
    if (this._idleTimer) clearTimeout(this._idleTimer);
  }
}

export default BehaviorTracker;
