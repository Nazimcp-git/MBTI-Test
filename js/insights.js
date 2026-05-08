/**
 * Rule-Based Insight Engine
 * Generates MBTI personality insights without any AI API
 * Uses condition-matching templates for realistic, nuanced output
 */

// ─── Type Descriptions ────────────────────────────────────────────────────────

const TYPE_PROFILES = {
  INTJ: {
    name: "The Architect",
    tagline: "Visionary strategists who turn complex ideas into powerful plans.",
    emoji: "🏗️",
    color: "#6C63FF",
    core: "You possess one of the rarest and most strategically capable minds. You see inefficiencies others miss and have an uncanny ability to design systems that actually work. Your inner world is a constant stream of ideas, theories, and possibilities — and you have the quiet confidence to act on them.",
    strengths: ["Strategic thinking", "Independent problem solving", "High standards", "Long-term vision", "Intellectual depth"],
    challenges: ["Can appear overly critical", "May struggle to delegate", "Perfectionism can cause paralysis", "Difficulty with small talk"],
    careers: ["Software Architecture", "Data Science", "Strategic Consulting", "Research Science", "Entrepreneurship"],
    famous: ["Elon Musk", "Christopher Nolan", "Nikola Tesla"],
    compatibleTypes: ["ENFP", "ENTP"],
  },
  INTP: {
    name: "The Logician",
    tagline: "Innovative thinkers with an unquenchable thirst for knowledge.",
    emoji: "🔬",
    color: "#00BCD4",
    core: "Your mind is a precision instrument. You love to dissect ideas, find logical inconsistencies, and rebuild understanding from first principles. You have a rare gift for abstract thinking and can hold multiple complex frameworks in your head simultaneously. While you may appear reserved, your inner world is electrifyingly active.",
    strengths: ["Abstract reasoning", "Analytical precision", "Creativity in problem solving", "Intellectual honesty", "Objectivity"],
    challenges: ["Can be indecisive", "May overthink simple situations", "Struggles with routine tasks", "Social awkwardness in emotional situations"],
    careers: ["Mathematics", "Programming", "Philosophy", "Scientific Research", "Systems Engineering"],
    famous: ["Albert Einstein", "Bill Gates", "Larry Page"],
    compatibleTypes: ["ENTJ", "ESTJ"],
  },
  ENTJ: {
    name: "The Commander",
    tagline: "Bold natural leaders who always find a way — or make one.",
    emoji: "⚡",
    color: "#FF5722",
    core: "You are built to lead. With an exceptional ability to spot inefficiency and an unshakeable will to improve it, you consistently achieve what others only dream about. You set ambitious goals, inspire others with your conviction, and have the rare combination of vision AND execution ability.",
    strengths: ["Natural leadership", "Strategic planning", "Decisiveness", "High drive", "Clear communication"],
    challenges: ["Can be domineering", "Impatience with inefficiency", "May dismiss emotional concerns", "Work-life balance struggles"],
    careers: ["Executive Leadership", "Law", "Entrepreneurship", "Finance", "Project Management"],
    famous: ["Steve Jobs", "Margaret Thatcher", "Franklin D. Roosevelt"],
    compatibleTypes: ["INTP", "INFP"],
  },
  ENTP: {
    name: "The Debater",
    tagline: "Smart, curious minds who never resist a good challenge.",
    emoji: "💡",
    color: "#FF9800",
    core: "You live for intellectual sparring. You spot patterns faster than most, enjoy poking holes in conventional thinking, and have a magnetic ability to see what could be rather than what is. You thrive in environments of change and innovation, bringing creative energy that shifts paradigms.",
    strengths: ["Creative thinking", "Debate and persuasion", "Innovation", "Adaptability", "Charisma"],
    challenges: ["Can lose interest quickly", "May argue for its own sake", "Struggles with follow-through", "Can overlook feelings"],
    careers: ["Entrepreneurship", "Journalism", "Law", "Marketing", "Innovation Consulting"],
    famous: ["Mark Twain", "Tom Hanks", "Walt Disney"],
    compatibleTypes: ["INTJ", "INFJ"],
  },
  INFJ: {
    name: "The Advocate",
    tagline: "Quiet visionaries with an unwavering commitment to their values.",
    emoji: "🌿",
    color: "#4CAF50",
    core: "You are the rarest personality type — a paradox of quiet depth and powerful vision. You understand people on an almost intuitive level and feel a burning calling to make things better. Your empathy is not a weakness; it is your greatest superpower, allowing you to move people and create lasting change.",
    strengths: ["Empathy", "Insight into people", "Creative vision", "Integrity", "Long-term thinking"],
    challenges: ["Perfectionism", "Burnout from over-giving", "Difficulty with conflict", "Overly private"],
    careers: ["Counseling", "Writing", "Medicine", "Non-profit Leadership", "Human Rights"],
    famous: ["Nelson Mandela", "Martin Luther King Jr.", "Carl Jung"],
    compatibleTypes: ["ENTP", "ENFP"],
  },
  INFP: {
    name: "The Mediator",
    tagline: "Poetic souls with passionate idealism and deep inner richness.",
    emoji: "🌸",
    color: "#E91E63",
    core: "You experience the world with extraordinary depth and nuance. Guided by a rich inner compass of values, you pursue authenticity above all else. While you may seem gentle on the outside, you have a fierce inner core that will not compromise on what truly matters to you.",
    strengths: ["Deep empathy", "Creativity", "Idealism", "Adaptability", "Passion for meaning"],
    challenges: ["Self-critical", "Impractical at times", "Avoids conflict", "Difficult with structure"],
    careers: ["Creative Writing", "Counseling", "Arts", "Teaching", "Social Work"],
    famous: ["J.R.R. Tolkien", "William Shakespeare", "Princess Diana"],
    compatibleTypes: ["ENFJ", "ENTJ"],
  },
  ENFJ: {
    name: "The Protagonist",
    tagline: "Charismatic leaders who radiate influence and inspire everyone.",
    emoji: "🌟",
    color: "#9C27B0",
    core: "People naturally look to you for guidance — and you deliver. With a rare combination of empathy and confidence, you understand what motivates others and can bring out the best in everyone around you. You are the one who builds communities, lifts spirits, and turns groups into movements.",
    strengths: ["People skills", "Inspiring leadership", "Organization", "Empathy", "Communication"],
    challenges: ["Overly idealistic", "Struggles to say no", "Sensitive to criticism", "Self-neglect"],
    careers: ["Teaching", "Coaching", "HR Leadership", "Politics", "Public Relations"],
    famous: ["Barack Obama", "Oprah Winfrey", "Emma Watson"],
    compatibleTypes: ["INFP", "INTP"],
  },
  ENFP: {
    name: "The Campaigner",
    tagline: "Free spirits who see life as a rich tapestry of possibilities.",
    emoji: "🎨",
    color: "#FF4081",
    core: "You are a burst of creative energy. Where others see a closed door, you imagine ten different windows. You connect with people effortlessly and find inspiration everywhere — in conversations, art, unexpected ideas. Your enthusiasm is infectious and your curiosity about human nature is boundless.",
    strengths: ["Creativity", "Social connection", "Enthusiasm", "Empathy", "Adaptability"],
    challenges: ["Difficulty with routine", "Overthinking", "People-pleasing", "Unfocused at times"],
    careers: ["Entrepreneurship", "Acting", "Journalism", "Counseling", "Marketing"],
    famous: ["Robin Williams", "Ellen DeGeneres", "Will Smith"],
    compatibleTypes: ["INTJ", "INFJ"],
  },
  ISTJ: {
    name: "The Logistician",
    tagline: "Reliable, dependable, and always true to their word.",
    emoji: "📋",
    color: "#607D8B",
    core: "You are the backbone of every team and institution. Methodical, responsible, and deeply principled, you bring order to chaos and can always be relied upon to follow through. You have a powerful memory for detail and an unshakeable sense of duty that earns you deep trust.",
    strengths: ["Reliability", "Detail orientation", "Integrity", "Organization", "Practicality"],
    challenges: ["Resistance to change", "Overly rigid at times", "Difficulty expressing emotions", "Judgmental of rule-breakers"],
    careers: ["Accounting", "Law", "Military", "Logistics", "Healthcare Administration"],
    famous: ["Warren Buffett", "Queen Elizabeth II", "George Washington"],
    compatibleTypes: ["ESFP", "ESTP"],
  },
  ISFJ: {
    name: "The Defender",
    tagline: "Dedicated protectors with a warm heart and quiet strength.",
    emoji: "🛡️",
    color: "#795548",
    core: "You care deeply and show it through action. Your loyalty is extraordinary — once someone has earned your trust, you will go to extraordinary lengths for them. You notice the small things others overlook, remember what matters to people, and create spaces where everyone feels genuinely cared for.",
    strengths: ["Loyalty", "Empathy", "Reliability", "Attention to detail", "Patience"],
    challenges: ["Avoids confrontation", "Neglects own needs", "Difficulty accepting change", "Takes criticism personally"],
    careers: ["Nursing", "Teaching", "Social Work", "HR", "Interior Design"],
    famous: ["Mother Teresa", "Rosa Parks", "Kate Middleton"],
    compatibleTypes: ["ESFP", "ESTP"],
  },
  ESTJ: {
    name: "The Executive",
    tagline: "Exceptional organizers who uphold tradition and order.",
    emoji: "🎯",
    color: "#F44336",
    core: "You excel at bringing structure and order to the world around you. With clear opinions, strong values, and a dedication to competence, you are a natural authority figure. You set the bar high for yourself and others, and you deliver results through sheer will and systematic effort.",
    strengths: ["Leadership", "Organization", "Dependability", "Directness", "Work ethic"],
    challenges: ["Inflexibility", "Difficulty with emotions", "Can be controlling", "Judgmental"],
    careers: ["Business Management", "Law Enforcement", "Finance", "Military", "Project Management"],
    famous: ["Hillary Clinton", "Frank Sinatra", "Sonia Sotomayor"],
    compatibleTypes: ["ISFP", "ISTP"],
  },
  ESFJ: {
    name: "The Consul",
    tagline: "Extraordinarily caring, social and popular people.",
    emoji: "🤝",
    color: "#2196F3",
    core: "Harmony is your superpower. You have an extraordinary ability to bring people together, make everyone feel included, and create warm environments where people thrive. You are deeply attuned to others' needs and derive profound satisfaction from helping and being needed.",
    strengths: ["Social intelligence", "Empathy", "Teamwork", "Loyalty", "Practical care"],
    challenges: ["Too self-sacrificing", "Sensitive to criticism", "Difficulty with criticism", "Approval-seeking"],
    careers: ["Teaching", "Nursing", "Event Planning", "HR", "Community Management"],
    famous: ["Taylor Swift", "Bill Clinton", "Jennifer Garner"],
    compatibleTypes: ["ISFP", "ISTP"],
  },
  ISTP: {
    name: "The Virtuoso",
    tagline: "Bold experimenters and masters of all kinds of tools.",
    emoji: "🔧",
    color: "#009688",
    core: "You are the ultimate hands-on problem solver. Your ability to understand how things work — physically, mechanically, systematically — borders on the intuitive. You are coolheaded in crises, endlessly curious about how things fit together, and most alive when working with your hands or mind on a real, concrete challenge.",
    strengths: ["Technical mastery", "Crisis management", "Creativity in solutions", "Independence", "Observation"],
    challenges: ["Reserved", "Risk-taking", "Commitment issues", "Insensitive at times"],
    careers: ["Engineering", "Mechanics", "Software Development", "Forensics", "Athletics"],
    famous: ["Michael Jordan", "Clint Eastwood", "Bruce Lee"],
    compatibleTypes: ["ESTJ", "ESFJ"],
  },
  ISFP: {
    name: "The Adventurer",
    tagline: "Flexible, charming artists who live in the moment.",
    emoji: "🎭",
    color: "#FF7043",
    core: "You live in a world of beauty, sensation, and authentic expression. Guided by your values and your senses, you bring a unique aesthetic vision to everything you do. You may be quiet, but your actions speak louder than words — you show love through kindness, art, and presence.",
    strengths: ["Creativity", "Empathy", "Sensory awareness", "Adaptability", "Authenticity"],
    challenges: ["Avoids conflict", "Difficulty with planning", "Sensitive", "Unpredictable"],
    careers: ["Visual Arts", "Music", "Fashion Design", "Nursing", "Teaching"],
    famous: ["Frida Kahlo", "Michael Jackson", "Jimi Hendrix"],
    compatibleTypes: ["ESTJ", "ESFJ"],
  },
  ESTP: {
    name: "The Entrepreneur",
    tagline: "Smart, energetic risk-takers who are fully present in the moment.",
    emoji: "🚀",
    color: "#FFC107",
    core: "You are where the action is. Bold, perceptive, and endlessly energetic, you thrive on real-world challenge and immediate results. You read people and situations with remarkable speed, and your ability to act decisively in the moment makes you a natural in high-stakes environments.",
    strengths: ["Action-oriented", "Perceptive", "Charisma", "Direct communication", "Resourcefulness"],
    challenges: ["Impatience", "Risk-taking", "Difficulty with feelings", "Short-term focus"],
    careers: ["Sales", "Entrepreneurship", "Emergency Services", "Sports", "Real Estate"],
    famous: ["Donald Trump", "Evel Knievel", "Mae West"],
    compatibleTypes: ["ISFJ", "ISTJ"],
  },
  ESFP: {
    name: "The Entertainer",
    tagline: "Spontaneous, energetic, and enthusiastic entertainers.",
    emoji: "🎉",
    color: "#FFEB3B",
    color2: "#FF9800",
    core: "You are pure joy in human form. You make even the most mundane moments memorable, love bringing people together, and have an infectious enthusiasm for life. You are deeply sensitive to others' emotional needs and have a natural talent for making people feel seen and celebrated.",
    strengths: ["Social energy", "Spontaneity", "Generosity", "Practical observation", "Warmth"],
    challenges: ["Avoids long-term planning", "Sensitive to criticism", "Easily bored", "Impulsive"],
    careers: ["Entertainment", "Event Planning", "Teaching", "Sales", "Healthcare"],
    famous: ["Marilyn Monroe", "Elvis Presley", "Jamie Oliver"],
    compatibleTypes: ["ISTJ", "ISFJ"],
  },
};

// ─── Behavioral Insight Templates ─────────────────────────────────────────────

const BEHAVIORAL_INSIGHTS = [
  // Response time insights
  {
    condition: (stats) => stats.avgResponseTime < 4,
    insight: "⚡ Your lightning-fast responses signal decisive confidence. You trust your instincts and rarely second-guess your first impression — a powerful trait in fast-moving environments.",
  },
  {
    condition: (stats) => stats.avgResponseTime >= 4 && stats.avgResponseTime < 10,
    insight: "⚖️ Your measured response pace reflects careful consideration. You take just enough time to think without overthinking — a sign of balanced self-awareness.",
  },
  {
    condition: (stats) => stats.avgResponseTime >= 10 && stats.avgResponseTime < 20,
    insight: "🔍 Your thoughtful, deliberate pace shows you process deeply before committing. This reflects genuine introspection and a desire to answer authentically rather than impulsively.",
  },
  {
    condition: (stats) => stats.avgResponseTime >= 20,
    insight: "🌊 Your extended reflection time suggests you experience internal complexity when making decisions. This depth is a strength — you don't settle for surface-level answers.",
  },

  // Answer-change insights
  {
    condition: (stats) => stats.totalChanges === 0,
    insight: "🎯 You answered with unwavering consistency — no second-guessing, no revisions. This points to high self-certainty and a stable sense of identity.",
  },
  {
    condition: (stats) => stats.totalChanges >= 1 && stats.totalChanges <= 3,
    insight: "🔄 You revised a few answers along the way. This healthy reconsideration shows you weigh both perspectives genuinely before committing.",
  },
  {
    condition: (stats) => stats.totalChanges > 3 && stats.totalChanges <= 6,
    insight: "💭 Your frequent answer revisions suggest you feel genuine pull from multiple sides. This internal tension is characteristic of a nuanced, multi-dimensional personality.",
  },
  {
    condition: (stats) => stats.totalChanges > 6,
    insight: "🌀 High answer variability indicates you are in an exploratory phase of self-understanding. You may find that your personality is actively evolving right now.",
  },

  // Decisiveness score
  {
    condition: (stats) => stats.decisiveness >= 80,
    insight: "✅ Your decisiveness score is exceptionally high. You approach choices with clarity and execute without unnecessary hesitation — a hallmark of confident leaders.",
  },
  {
    condition: (stats) => stats.decisiveness >= 50 && stats.decisiveness < 80,
    insight: "🧩 Your moderate decisiveness reflects a thoughtful nature — you don't rush, but you also don't stall. You're good at finding the right balance between speed and care.",
  },
  {
    condition: (stats) => stats.decisiveness < 50,
    insight: "🪞 Your lower decisiveness score suggests you're a deep thinker who genuinely grapples with complexity. This can be a tremendous asset in roles that reward nuance over speed.",
  },

  // Session duration
  {
    condition: (stats) => stats.sessionDuration < 120,
    insight: "⏩ You completed the assessment swiftly. Whether this reflects confidence or efficiency, you clearly don't waste time deliberating once you know your answer.",
  },
  {
    condition: (stats) => stats.sessionDuration >= 120 && stats.sessionDuration < 300,
    insight: "🕐 Your session pace was reflective yet efficient. You took the assessment seriously without letting it become an ordeal — a good sign of psychological balance.",
  },
  {
    condition: (stats) => stats.sessionDuration >= 300,
    insight: "📖 You invested significant time in this assessment. Your thoroughness suggests you take self-knowledge seriously and seek genuine insight rather than quick labels.",
  },
];

// ─── Dimension-Specific Insights ──────────────────────────────────────────────

const DIMENSION_INSIGHTS = {
  EI: {
    high_E: "Your strong Extroversion means you genuinely thrive in social environments. You aren't just comfortable with people — you're energized by them. Social connections are how you process and make sense of the world.",
    moderate_E: "You lean Extroverted, enjoying social interaction while also appreciating time to recharge. You adapt well to both collaborative and solo environments.",
    balanced: "You sit near the middle of the E/I spectrum — sometimes called an 'Ambivert.' You can shift modes effectively, making you unusually socially versatile.",
    moderate_I: "You lean Introverted, preferring depth over breadth in social interaction. One meaningful conversation beats a room full of small talk for you.",
    high_I: "Your strong Introversion reflects a rich inner world and a need for genuine solitude to recharge. Social interaction has its place, but quiet reflection is where you do your best thinking.",
  },
  SN: {
    high_N: "Your strong Intuition means you're drawn to patterns, symbols, and future possibilities far more than present-moment facts. You connect dots others don't even see as dots.",
    moderate_N: "You lean toward Intuition, comfortable with abstract ideas while still grounding them in practical relevance. You're equally at home in theory and application.",
    balanced: "Your Sensing/Intuition balance means you're exceptionally grounded yet open-minded — you bridge the gap between the visionary and the pragmatist.",
    moderate_S: "You lean Sensing, trusting concrete experience and observable data. You're practical, detail-focused, and build on what's proven rather than what's theoretical.",
    high_S: "Your strong Sensing preference means you live richly in the present moment and trust what you can directly observe and experience. You're deeply attuned to reality as it actually is.",
  },
  TF: {
    high_T: "Your strong Thinking preference means you lead with logic and objective analysis. You hold your positions under pressure and are willing to say what's true even when it's uncomfortable.",
    moderate_T: "You lean Thinking, making decisions primarily through logic while still being aware of emotional impacts. You're rigorous but not cold.",
    balanced: "You balance Thinking and Feeling with unusual skill, able to switch between analytical and empathetic modes based on what the situation calls for.",
    moderate_F: "You lean Feeling, weighing the human impact of decisions heavily. Your empathy is a genuine strength in building trust and maintaining relationships.",
    high_F: "Your strong Feeling preference means you are deeply attuned to the emotional landscape of every situation. You bring heart, compassion, and human understanding to everything you do.",
  },
  JP: {
    high_J: "Your strong Judging preference means structure, planning, and closure are not just preferences — they're needs. You thrive when things are organized, decided, and moving forward.",
    moderate_J: "You lean toward Judging, preferring plans and predictability while still being able to adapt when circumstances demand it.",
    balanced: "Your J/P balance gives you the ability to be organized when needed and spontaneous when called for — a rare and valuable combination.",
    moderate_P: "You lean Perceiving, keeping options open and adapting naturally to change. You work best when you have flexibility to respond to the moment.",
    high_P: "Your strong Perceiving preference means you are naturally adaptable, spontaneous, and alive to possibility. You resist closure because you know better options may still emerge.",
  },
};

// ─── Main Insight Generator ───────────────────────────────────────────────────

class InsightEngine {
  constructor(result) {
    this.result = result;
    this.profile = TYPE_PROFILES[result.type] || this._buildFallbackProfile(result.type);
  }

  _buildFallbackProfile(type) {
    return {
      name: `The ${type}`,
      tagline: "A unique combination of traits shaping a distinctive perspective.",
      emoji: "🧠",
      color: "#6C63FF",
      core: `You are a ${type} — a rare combination of personality traits that gives you a distinctive way of engaging with the world.`,
      strengths: ["Adaptability", "Self-awareness", "Unique perspective", "Intellectual curiosity"],
      challenges: ["May feel misunderstood", "Internal complexity", "Balancing competing tendencies"],
      careers: ["Consulting", "Research", "Creative Fields", "Leadership"],
      famous: [],
      compatibleTypes: [],
    };
  }

  /** Generate complete insight package */
  generate() {
    const { dimensions, sessionStats } = this.result;
    const profile = this.profile;

    return {
      profile,
      typeInsights: this._generateTypeInsights(),
      dimensionInsights: this._generateDimensionInsights(dimensions),
      behavioralInsights: this._generateBehavioralInsights(sessionStats),
      cognitiveStack: this._getCognitiveStack(),
      personalityCompass: this._getPersonalityCompass(dimensions),
    };
  }

  _generateTypeInsights() {
    const p = this.profile;
    return {
      coreDescription: p.core,
      strengthsNarrative: `Your core strengths — ${p.strengths.slice(0, 3).join(", ")} — position you uniquely in both professional and personal arenas. These are not just traits; they're the foundation of how you create value in the world.`,
      challengesNarrative: `Your growth edges — ${p.challenges.slice(0, 2).join(" and ")} — are not flaws but invitations for development. Every personality type has its own particular form of growth to pursue.`,
      careerNarrative: `Environments where you tend to thrive include ${p.careers.slice(0, 3).join(", ")} — spaces where your natural strengths are valued and your way of working is an asset.`,
    };
  }

  _generateDimensionInsights(dimensions) {
    const insights = {};
    for (const [dim, data] of Object.entries(dimensions)) {
      const pct = data.percentage;
      const dominant = data.dominant;
      const templates = DIMENSION_INSIGHTS[dim];
      if (!templates) continue;

      let key;
      if (pct >= 80) key = `high_${dominant}`;
      else if (pct >= 65) key = `moderate_${dominant}`;
      else key = "balanced";

      // Fallback for S and F and P keys
      if (!templates[key]) {
        const altKey = Object.keys(templates).find(k => k.includes(dominant)) || "balanced";
        key = altKey;
      }

      insights[dim] = {
        letter: dominant,
        percentage: pct,
        insight: templates[key] || `Your ${dim} dimension shows a ${dominant} preference at ${pct}%.`,
      };
    }
    return insights;
  }

  _generateBehavioralInsights(sessionStats) {
    const matched = BEHAVIORAL_INSIGHTS
      .filter(item => item.condition(sessionStats))
      .map(item => item.insight);

    // Always return at least 2 insights
    if (matched.length === 0) {
      matched.push("Your behavioral patterns during this assessment are unique and nuanced, reflecting the complexity of your inner world.");
    }

    return matched;
  }

  _getCognitiveStack() {
    // Simplified cognitive function mapping for all 16 types
    const stacks = {
      INTJ: ["Ni (Introverted Intuition)", "Te (Extroverted Thinking)", "Fi (Introverted Feeling)", "Se (Extroverted Sensing)"],
      INTP: ["Ti (Introverted Thinking)", "Ne (Extroverted Intuition)", "Si (Introverted Sensing)", "Fe (Extroverted Feeling)"],
      ENTJ: ["Te (Extroverted Thinking)", "Ni (Introverted Intuition)", "Se (Extroverted Sensing)", "Fi (Introverted Feeling)"],
      ENTP: ["Ne (Extroverted Intuition)", "Ti (Introverted Thinking)", "Fe (Extroverted Feeling)", "Si (Introverted Sensing)"],
      INFJ: ["Ni (Introverted Intuition)", "Fe (Extroverted Feeling)", "Ti (Introverted Thinking)", "Se (Extroverted Sensing)"],
      INFP: ["Fi (Introverted Feeling)", "Ne (Extroverted Intuition)", "Si (Introverted Sensing)", "Te (Extroverted Thinking)"],
      ENFJ: ["Fe (Extroverted Feeling)", "Ni (Introverted Intuition)", "Se (Extroverted Sensing)", "Ti (Introverted Thinking)"],
      ENFP: ["Ne (Extroverted Intuition)", "Fi (Introverted Feeling)", "Te (Extroverted Thinking)", "Si (Introverted Sensing)"],
      ISTJ: ["Si (Introverted Sensing)", "Te (Extroverted Thinking)", "Fi (Introverted Feeling)", "Ne (Extroverted Intuition)"],
      ISFJ: ["Si (Introverted Sensing)", "Fe (Extroverted Feeling)", "Ti (Introverted Thinking)", "Ne (Extroverted Intuition)"],
      ESTJ: ["Te (Extroverted Thinking)", "Si (Introverted Sensing)", "Ne (Extroverted Intuition)", "Fi (Introverted Feeling)"],
      ESFJ: ["Fe (Extroverted Feeling)", "Si (Introverted Sensing)", "Ne (Extroverted Intuition)", "Ti (Introverted Thinking)"],
      ISTP: ["Ti (Introverted Thinking)", "Se (Extroverted Sensing)", "Ni (Introverted Intuition)", "Fe (Extroverted Feeling)"],
      ISFP: ["Fi (Introverted Feeling)", "Se (Extroverted Sensing)", "Ni (Introverted Intuition)", "Te (Extroverted Thinking)"],
      ESTP: ["Se (Extroverted Sensing)", "Ti (Introverted Thinking)", "Fe (Extroverted Feeling)", "Ni (Introverted Intuition)"],
      ESFP: ["Se (Extroverted Sensing)", "Fi (Introverted Feeling)", "Te (Extroverted Thinking)", "Ni (Introverted Intuition)"],
    };
    return stacks[this.result.type] || ["Function stack not available for this type"];
  }

  _getPersonalityCompass(dimensions) {
    return {
      EI: { letter: dimensions.EI.dominant, percentage: dimensions.EI.percentage },
      SN: { letter: dimensions.SN.dominant, percentage: dimensions.SN.percentage },
      TF: { letter: dimensions.TF.dominant, percentage: dimensions.TF.percentage },
      JP: { letter: dimensions.JP.dominant, percentage: dimensions.JP.percentage },
    };
  }
}

export { InsightEngine, TYPE_PROFILES };
