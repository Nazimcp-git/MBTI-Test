/**
 * Adaptive MBTI Scoring Engine — v2
 * Supports 4-option questions, multi-dimensional scoring, and enhanced followup logic.
 */

import { QUESTIONS, DIMENSION_STARTERS, QUESTION_MAP } from "./questions.js";
import BehaviorTracker from "./tracker.js";

class AdaptiveEngine {
  constructor(tracker) {
    this.tracker = tracker;
    this.scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
    this.confidence = { EI: 0, SN: 0, TF: 0, JP: 0 };
    this.answeredIds = new Set();
    this.queue = [];
    this.history = [];
    this._buildQueue();
  }

  _buildQueue() {
    const starters = [
      ...DIMENSION_STARTERS.EI,
      ...DIMENSION_STARTERS.SN,
      ...DIMENSION_STARTERS.TF,
      ...DIMENSION_STARTERS.JP,
    ];
    this.queue = starters.filter(id => !this.answeredIds.has(id));
  }

  nextQuestion() {
    if (this.queue.length === 0) return null;
    const id = this.queue.shift();
    return QUESTION_MAP[id] || null;
  }

  isComplete() {
    return this.queue.length === 0 && this._allDimensionsConfident();
  }

  _allDimensionsConfident() {
    return ["EI", "SN", "TF", "JP"].every(d => Math.abs(this.scores[d]) >= 4);
  }

  submitAnswer(question, answer) {
    const { hesitancyMod, speedMod, responseTime, changed } = this.tracker.getBehavioralModifiers(question.id);
    const behaviorScale = 1 + speedMod + hesitancyMod;

    if (question.scoring && question.scoring[answer.label]) {
      // ── Multi-dimensional scoring (v2 questions) ──────────────────────
      const dimScores = question.scoring[answer.label];
      const primaryDim = question.dimension;

      for (const [dim, rawScore] of Object.entries(dimScores)) {
        if (rawScore === 0) continue;
        // Behavioural modifiers only amplify the primary dimension
        const adjusted = dim === primaryDim ? rawScore * behaviorScale : rawScore;
        this.scores[dim] += adjusted;
      }

      // Confidence tracked on primary dimension
      const primaryRaw = dimScores[primaryDim] ?? 0;
      this.confidence[primaryDim] += Math.abs(primaryRaw) * (changed ? 0.5 : 1.0);

      this.answeredIds.add(question.id);
      this.history.push({
        questionId: question.id,
        dimension: question.dimension,
        answer: answer.label,
        value: primaryRaw,
        responseTime,
        changed,
      });
    } else {
      // ── Legacy single-dimension scoring (v1 questions) ─────────────────
      const rawValue = answer.value;
      const adjustedValue = rawValue * behaviorScale;
      this.scores[question.dimension] += adjustedValue;
      this.confidence[question.dimension] += Math.abs(rawValue) * (changed ? 0.5 : 1.0);

      this.answeredIds.add(question.id);
      this.history.push({
        questionId: question.id,
        dimension: question.dimension,
        answer: answer.label,
        value: adjustedValue,
        responseTime,
        changed,
      });
    }

    this._injectFollowup(question, answer);
    this._reinforceLowConfidenceDimension(question.dimension);
  }

  _injectFollowup(question, answer) {
    if (!question.followup || Object.keys(question.followup).length === 0) return;

    const dim = question.dimension;
    const score = this.scores[dim];
    const side = score >= 0 ? dim[0] : dim[1]; // e.g. "E" or "I"
    const isStrong = Math.abs(score) >= 4;

    let followupId;
    if (isStrong) {
      // New format: strong_E / strong_I
      followupId = question.followup[`strong_${side}`]
        || question.followup[side]
        || null;
    } else {
      // Neutral / old format
      followupId = question.followup.neutral
        || question.followup[side]
        || question.followup[dim[0]]
        || question.followup[dim[1]]
        || null;
    }

    if (followupId && !this.answeredIds.has(followupId) && !this.queue.includes(followupId)) {
      this.queue.unshift(followupId);
    }
  }

  _reinforceLowConfidenceDimension(dimension) {
    const conf = this.confidence[dimension];
    if (conf >= 4) return;

    const candidates = QUESTIONS.filter(
      q => q.dimension === dimension
        && q.difficulty >= 3
        && !this.answeredIds.has(q.id)
        && !this.queue.includes(q.id)
    );
    if (candidates.length > 0) {
      this.queue.push(candidates[0].id);
    }
  }

  computeResult() {
    const sessionStats = this.tracker.getSessionStats();
    const dimResult = {};
    let typeStr = "";

    const dimensionMap = {
      EI: ["E", "I"],
      SN: ["N", "S"],
      TF: ["T", "F"],
      JP: ["J", "P"],
    };

    for (const [dim, letters] of Object.entries(dimensionMap)) {
      const score = this.scores[dim];
      const [posLetter, negLetter] = letters;

      const maxPossible = QUESTIONS
        .filter(q => q.dimension === dim)
        .reduce((sum, q) => sum + q.weight * 3, 0);

      const rawPct = (score / maxPossible) * 100;
      const clampedPct = Math.max(-100, Math.min(100, rawPct));
      const dominant = clampedPct >= 0 ? posLetter : negLetter;
      const percentage = Math.round(Math.abs(clampedPct));

      dimResult[dim] = {
        dominant,
        percentage: Math.max(50, Math.min(95, 50 + percentage / 2)),
        score: +score.toFixed(2),
        rawPct: +clampedPct.toFixed(1),
      };
      typeStr += dominant;
    }

    return {
      type: typeStr,
      dimensions: dimResult,
      sessionStats,
      history: this.history,
      timestamp: Date.now(),
    };
  }

  serialize() {
    return {
      scores: this.scores,
      confidence: this.confidence,
      answeredIds: [...this.answeredIds],
      queue: this.queue,
      history: this.history,
    };
  }

  restore(data) {
    this.scores = data.scores || this.scores;
    this.confidence = data.confidence || this.confidence;
    this.answeredIds = new Set(data.answeredIds || []);
    this.queue = data.queue || [];
    this.history = data.history || [];
  }

  get answeredCount() { return this.answeredIds.size; }
  get totalExpected() { return 28; }
  get progressPercent() {
    return Math.min(100, Math.round((this.answeredCount / this.totalExpected) * 100));
  }
}

export default AdaptiveEngine;
