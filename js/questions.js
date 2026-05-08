/**
 * MBTI PSYCHOMETRIC DATASET - Simple English
 * Features: Multi-dimensional scoring, cognitive function alignment.
 */

const QUESTIONS = [
  // ═══════════════════════════ E/I DIMENSION ═══════════════════════════
  {
    id: "EI_ADV_01",
    dimension: "EI",
    subDimension: ["E", "I"],
    weight: 2,
    difficulty: 1,
    cognitiveFunctions: ["Fe", "Fi", "Te", "Ti"],
    biasTag: "none",
    text: "You've just been handed a huge, confusing project with a short deadline. What is your first instinct?",
    options: [
      { label: "A", text: "Get the team together in a room to talk it out and build some energy.", value: 0 },
      { label: "B", text: "Go off by yourself to make sense of the details before talking to anyone.", value: 0 },
      { label: "C", text: "Start doing the most obvious tasks right away to see what happens.", value: 0 },
      { label: "D", text: "Find one person you trust to bounce your initial ideas off of.", value: 0 }
    ],
    scoring: {
      A: { EI: 3, SN: 0, TF: 0, JP: -1 },
      B: { EI: -3, SN: 1, TF: 1, JP: 1 },
      C: { EI: 1, SN: -2, TF: 0, JP: -2 },
      D: { EI: -1, SN: 0, TF: 1, JP: 0 }
    },
    followup: {
      strong_E: "EI_ADV_02",
      strong_I: "EI_ADV_03",
      neutral: "EI_ADV_04"
    }
  },
  {
    id: "EI_ADV_02",
    dimension: "EI",
    subDimension: ["E", "I"],
    weight: 3,
    difficulty: 2,
    cognitiveFunctions: ["Ne", "Ni"],
    biasTag: "social_desirability",
    text: "At a work event, you are standing with important people who are talking about something you don't know much about. Inside, you are thinking:",
    options: [
      { label: "A", text: "I should ask good questions to keep the conversation going and make connections.", value: 0 },
      { label: "B", text: "I'll just listen closely to figure out what's really going on between them.", value: 0 },
      { label: "C", text: "I'll try to change the subject to something I actually know about.", value: 0 },
      { label: "D", text: "This is exhausting. I need to find a polite way to leave.", value: 0 }
    ],
    scoring: {
      A: { EI: 3, SN: 0, TF: -1, JP: 0 },
      B: { EI: -2, SN: 2, TF: 1, JP: 0 },
      C: { EI: 1, SN: 1, TF: 0, JP: 0 },
      D: { EI: -3, SN: 0, TF: 0, JP: 0 }
    },
    followup: {
      strong_E: null,
      strong_I: "EI_ADV_05",
      neutral: null
    }
  },
  {
    id: "EI_ADV_03",
    dimension: "EI",
    subDimension: ["E", "I"],
    weight: 3,
    difficulty: 3,
    cognitiveFunctions: ["Fi", "Fe"],
    biasTag: "consistency_trap",
    text: "After working from home for months away from your team, you notice your mood changing. Why?",
    options: [
      { label: "A", text: "I feel stuck because I miss the lively office energy and random chats.", value: 0 },
      { label: "B", text: "I love the quiet focus time, but I do miss having deep, one-on-one talks.", value: 0 },
      { label: "C", text: "I'm struggling because my work life and home life have totally blended together.", value: 0 },
      { label: "D", text: "I feel great because I don't have to deal with annoying office drama anymore.", value: 0 }
    ],
    scoring: {
      A: { EI: 3, SN: 0, TF: 0, JP: 0 },
      B: { EI: -1, SN: 0, TF: 1, JP: 1 },
      C: { EI: 0, SN: -1, TF: 0, JP: 2 },
      D: { EI: -3, SN: 0, TF: 0, JP: 0 }
    },
    followup: {
      strong_E: null,
      strong_I: null,
      neutral: null
    }
  },
  {
    id: "EI_ADV_04",
    dimension: "EI",
    subDimension: ["E", "I"],
    weight: 4,
    difficulty: 4,
    cognitiveFunctions: ["Ti", "Te", "Fi", "Fe"],
    biasTag: "none",
    text: "You made a tough choice and someone is arguing with you about it. How do you naturally defend yourself?",
    options: [
      { label: "A", text: "I talk fast and throw out lots of different ideas until they see my point.", value: 0 },
      { label: "B", text: "I get quiet and think until I have the perfect, flawless argument.", value: 0 },
      { label: "C", text: "I point to facts, rules, or numbers that prove I am right.", value: 0 },
      { label: "D", text: "I stand my ground quietly because I know in my heart I did the right thing.", value: 0 }
    ],
    scoring: {
      A: { EI: 3, SN: 2, TF: 0, JP: -1 },
      B: { EI: -3, SN: 0, TF: 2, JP: 1 },
      C: { EI: 2, SN: -1, TF: 2, JP: 1 },
      D: { EI: -3, SN: 1, TF: -2, JP: 0 }
    },
    followup: {
      strong_E: null,
      strong_I: null,
      neutral: null
    }
  },
  {
    id: "EI_ADV_05",
    dimension: "EI",
    subDimension: ["E", "I"],
    weight: 2,
    difficulty: 2,
    cognitiveFunctions: ["Se", "Si"],
    biasTag: "none",
    text: "The morning after a huge, loud, fun party, what are you thinking about?",
    options: [
      { label: "A", text: "I'm still riding the high! When is the next party?", value: 0 },
      { label: "B", text: "I'm replaying conversations in my head, wondering what people really meant.", value: 0 },
      { label: "C", text: "I'm just glad it's over and I can finally relax in peace today.", value: 0 },
      { label: "D", text: "I'm annoyed that the music was so loud we couldn't have real conversations.", value: 0 }
    ],
    scoring: {
      A: { EI: 3, SN: -1, TF: 0, JP: -1 },
      B: { EI: -2, SN: 2, TF: 1, JP: 0 },
      C: { EI: -3, SN: 0, TF: 0, JP: 1 },
      D: { EI: -1, SN: 2, TF: 0, JP: 0 }
    },
    followup: {
      strong_E: null,
      strong_I: null,
      neutral: null
    }
  },

  // ═══════════════════════════ S/N DIMENSION ═══════════════════════════
  {
    id: "SN_ADV_01",
    dimension: "SN",
    subDimension: ["S", "N"],
    weight: 2,
    difficulty: 1,
    cognitiveFunctions: ["Ni", "Si", "Ne", "Se"],
    biasTag: "none",
    text: "You have to review a brand new piece of technology for your job. Where do you start?",
    options: [
      { label: "A", text: "I imagine how this will completely change the way people live ten years from now.", value: 0 },
      { label: "B", text: "I look at what it actually does today, how much it costs, and if it's easy to use.", value: 0 },
      { label: "C", text: "I brainstorm crazy, out-of-the-box ways we could use it for completely different things.", value: 0 },
      { label: "D", text: "I try to get my hands on it and test it myself to see if it actually works.", value: 0 }
    ],
    scoring: {
      A: { EI: 0, SN: 3, TF: 0, JP: 1 },
      B: { EI: 0, SN: -3, TF: 1, JP: 1 },
      C: { EI: 1, SN: 3, TF: 0, JP: -1 },
      D: { EI: 1, SN: -2, TF: 1, JP: -1 }
    },
    followup: {
      strong_N: "SN_ADV_02",
      strong_S: "SN_ADV_03",
      neutral: "SN_ADV_04"
    }
  },
  {
    id: "SN_ADV_02",
    dimension: "SN",
    subDimension: ["S", "N"],
    weight: 3,
    difficulty: 2,
    cognitiveFunctions: ["Ne", "Ni"],
    biasTag: "social_desirability",
    text: "When you are listening to a very inspiring speaker share a big vision, what is your brain doing?",
    options: [
      { label: "A", text: "I try to figure out the one big truth or main point behind everything they are saying.", value: 0 },
      { label: "B", text: "I'm fact-checking them in my head to see if their ideas would actually work in real life.", value: 0 },
      { label: "C", text: "My mind wanders off, thinking of a dozen other cool ideas inspired by what they said.", value: 0 },
      { label: "D", text: "I'm mostly watching their body language and seeing how they handle the crowd.", value: 0 }
    ],
    scoring: {
      A: { EI: -1, SN: 3, TF: 1, JP: 1 },
      B: { EI: -1, SN: -3, TF: 2, JP: 1 },
      C: { EI: 2, SN: 3, TF: -1, JP: -2 },
      D: { EI: 1, SN: -2, TF: 0, JP: -1 }
    },
    followup: {
      strong_N: null,
      strong_S: null,
      neutral: null
    }
  },
  {
    id: "SN_ADV_03",
    dimension: "SN",
    subDimension: ["S", "N"],
    weight: 3,
    difficulty: 3,
    cognitiveFunctions: ["Si", "Ni"],
    biasTag: "consistency_trap",
    text: "You have to build a tricky piece of furniture, but the instructions are terrible. What do you do?",
    options: [
      { label: "A", text: "Throw the instructions away and just figure out how the pieces fit together myself.", value: 0 },
      { label: "B", text: "Follow the terrible instructions step-by-step anyway so I don't mess up.", value: 0 },
      { label: "C", text: "Look at the picture on the box to understand the final goal, then build it my own way.", value: 0 },
      { label: "D", text: "Sort the pieces first, find the most important parts, and build around those.", value: 0 }
    ],
    scoring: {
      A: { EI: 1, SN: -2, TF: 0, JP: -2 },
      B: { EI: -1, SN: -3, TF: 0, JP: 2 },
      C: { EI: 0, SN: 2, TF: 0, JP: -1 },
      D: { EI: 0, SN: 1, TF: 2, JP: 1 }
    },
    followup: {
      strong_N: null,
      strong_S: null,
      neutral: null
    }
  },
  {
    id: "SN_ADV_04",
    dimension: "SN",
    subDimension: ["S", "N"],
    weight: 4,
    difficulty: 4,
    cognitiveFunctions: ["Ni", "Ne", "Si", "Se"],
    biasTag: "none",
    text: "When you think about 'Time' passing, how does it feel to you?",
    options: [
      { label: "A", text: "Like a circle. The past teaches us lessons that keep us grounded today.", value: 0 },
      { label: "B", text: "Like a straight line. Everything is moving toward one big future moment.", value: 0 },
      { label: "C", text: "Like a tree. Every choice we make creates a million different possible futures.", value: 0 },
      { label: "D", text: "Time doesn't matter much. Only right now, this exact moment, is real.", value: 0 }
    ],
    scoring: {
      A: { EI: -1, SN: -3, TF: 0, JP: 2 },
      B: { EI: -1, SN: 3, TF: 0, JP: 2 },
      C: { EI: 2, SN: 3, TF: 0, JP: -2 },
      D: { EI: 2, SN: -3, TF: 0, JP: -2 }
    },
    followup: {
      strong_N: null,
      strong_S: "SN_ADV_05",
      neutral: null
    }
  },
  {
    id: "SN_ADV_05",
    dimension: "SN",
    subDimension: ["S", "N"],
    weight: 2,
    difficulty: 2,
    cognitiveFunctions: ["Te", "Fe"],
    biasTag: "none",
    text: "A coworker tells you about a really weird dream they had last night. You:",
    options: [
      { label: "A", text: "Try to figure out the hidden meaning and what it says about their deep thoughts.", value: 0 },
      { label: "B", text: "Listen politely, but don't care much because dreams aren't real life.", value: 0 },
      { label: "C", text: "Enjoy the crazy story and start adding your own funny jokes to it.", value: 0 },
      { label: "D", text: "Try to figure out if they are stressed or upset about something in real life.", value: 0 }
    ],
    scoring: {
      A: { EI: -1, SN: 3, TF: 1, JP: 0 },
      B: { EI: 0, SN: -3, TF: 2, JP: 1 },
      C: { EI: 2, SN: 2, TF: -1, JP: -1 },
      D: { EI: 1, SN: -1, TF: -2, JP: 0 }
    },
    followup: {
      strong_N: null,
      strong_S: null,
      neutral: null
    }
  },

  // ═══════════════════════════ T/F DIMENSION ═══════════════════════════
  {
    id: "TF_ADV_01",
    dimension: "TF",
    subDimension: ["T", "F"],
    weight: 2,
    difficulty: 1,
    cognitiveFunctions: ["Ti", "Te", "Fi", "Fe"],
    biasTag: "none",
    text: "A great team member broke a major company rule. Firing them would ruin an important project and hurt the whole team. What do you do?",
    options: [
      { label: "A", text: "Fire them. Rules are rules. If you make an exception, the rules mean nothing.", value: 0 },
      { label: "B", text: "Keep them and handle it quietly. Hurting the whole team isn't worth it.", value: 0 },
      { label: "C", text: "Keep them until the project is done, then fire them so the work doesn't suffer.", value: 0 },
      { label: "D", text: "It depends on if what they did was morally wrong. If it was evil, they have to go.", value: 0 }
    ],
    scoring: {
      A: { EI: 0, SN: -1, TF: 3, JP: 2 },
      B: { EI: 1, SN: 1, TF: -3, JP: -1 },
      C: { EI: 1, SN: 0, TF: 2, JP: -2 },
      D: { EI: -2, SN: 1, TF: -2, JP: 1 }
    },
    followup: {
      strong_T: "TF_ADV_02",
      strong_F: "TF_ADV_03",
      neutral: "TF_ADV_04"
    }
  },
  {
    id: "TF_ADV_02",
    dimension: "TF",
    subDimension: ["T", "F"],
    weight: 3,
    difficulty: 2,
    cognitiveFunctions: ["Ti", "Te"],
    biasTag: "social_desirability",
    text: "A coworker is giving a presentation to the boss, but their facts are totally wrong. Speaking up will embarrass them. You:",
    options: [
      { label: "A", text: "Interrupt right away to fix it. The truth is more important than their feelings.", value: 0 },
      { label: "B", text: "Wait and tell the boss privately later, so my coworker isn't embarrassed.", value: 0 },
      { label: "C", text: "Say nothing. If the boss can't tell it's wrong, that's not my problem.", value: 0 },
      { label: "D", text: "Jump in and fix it, but phrase it as a 'helpful addition' to save their pride.", value: 0 }
    ],
    scoring: {
      A: { EI: 1, SN: -1, TF: 3, JP: 1 },
      B: { EI: -1, SN: 0, TF: 1, JP: 1 },
      C: { EI: -2, SN: 1, TF: 2, JP: -1 },
      D: { EI: 2, SN: 1, TF: -2, JP: -1 }
    },
    followup: {
      strong_T: null,
      strong_F: null,
      neutral: null
    }
  },
  {
    id: "TF_ADV_03",
    dimension: "TF",
    subDimension: ["T", "F"],
    weight: 3,
    difficulty: 3,
    cognitiveFunctions: ["Fi", "Fe"],
    biasTag: "consistency_trap",
    text: "You find out a charity you love uses sneaky, guilty tricks to get people to donate money. How do you react?",
    options: [
      { label: "A", text: "Stop supporting them. Doing bad things for a good cause is still bad.", value: 0 },
      { label: "B", text: "Keep supporting them. They still help people in need, and that's what matters most.", value: 0 },
      { label: "C", text: "Look at the numbers. If the tricks raise a lot more money for good, I'll accept it.", value: 0 },
      { label: "D", text: "Try to talk to the charity and convince them to be honest.", value: 0 }
    ],
    scoring: {
      A: { EI: -2, SN: 1, TF: -3, JP: 1 },
      B: { EI: 1, SN: -1, TF: -1, JP: -1 },
      C: { EI: 0, SN: -1, TF: 3, JP: 1 },
      D: { EI: 2, SN: 1, TF: -1, JP: 0 }
    },
    followup: {
      strong_T: null,
      strong_F: null,
      neutral: null
    }
  },
  {
    id: "TF_ADV_04",
    dimension: "TF",
    subDimension: ["T", "F"],
    weight: 4,
    difficulty: 4,
    cognitiveFunctions: ["Ti", "Fi"],
    biasTag: "none",
    text: "You just had a bad argument. You were totally right about the facts, but you were very mean. When you are alone later, what bothers you?",
    options: [
      { label: "A", text: "I feel bad because I broke my own personal rules about being a kind person.", value: 0 },
      { label: "B", text: "I'm annoyed because getting angry made them stop listening to my good points.", value: 0 },
      { label: "C", text: "I feel terrible that I hurt their feelings and ruined the peace between us.", value: 0 },
      { label: "D", text: "I don't really feel bad. The truth hurts sometimes, and they needed to hear it.", value: 0 }
    ],
    scoring: {
      A: { EI: -2, SN: 1, TF: -2, JP: 1 },
      B: { EI: 0, SN: 0, TF: 2, JP: -1 },
      C: { EI: 2, SN: -1, TF: -3, JP: 0 },
      D: { EI: -1, SN: 0, TF: 3, JP: 1 }
    },
    followup: {
      strong_T: "TF_ADV_05",
      strong_F: null,
      neutral: null
    }
  },
  {
    id: "TF_ADV_05",
    dimension: "TF",
    subDimension: ["T", "F"],
    weight: 2,
    difficulty: 2,
    cognitiveFunctions: ["Te", "Fe"],
    biasTag: "none",
    text: "When you read an article by someone whose opinions you completely hate, what do you usually do?",
    options: [
      { label: "A", text: "I pick apart their bad logic to prove why they are stupid.", value: 0 },
      { label: "B", text: "I try to figure out what happened in their life to make them think this way.", value: 0 },
      { label: "C", text: "I just stop reading. Reading toxic stuff ruins my mood.", value: 0 },
      { label: "D", text: "I try to figure out who is paying them to say these things.", value: 0 }
    ],
    scoring: {
      A: { EI: -1, SN: 0, TF: 3, JP: 1 },
      B: { EI: 1, SN: 2, TF: -2, JP: -1 },
      C: { EI: -2, SN: 0, TF: -1, JP: 1 },
      D: { EI: 1, SN: 1, TF: 2, JP: 0 }
    },
    followup: {
      strong_T: null,
      strong_F: null,
      neutral: null
    }
  },

  // ═══════════════════════════ J/P DIMENSION ═══════════════════════════
  {
    id: "JP_ADV_01",
    dimension: "JP",
    subDimension: ["J", "P"],
    weight: 2,
    difficulty: 1,
    cognitiveFunctions: ["Ni", "Ne", "Si", "Se"],
    biasTag: "none",
    text: "You are given 3 months off from work to do whatever you want. What do you do?",
    options: [
      { label: "A", text: "I make a strict schedule to finally learn that hard skill I've been putting off.", value: 0 },
      { label: "B", text: "I buy a one-way ticket somewhere and just see what happens every day.", value: 0 },
      { label: "C", text: "I pick a general goal, but keep my days pretty open to go with the flow.", value: 0 },
      { label: "D", text: "I stay home in my comfort zone and just relax without any plans at all.", value: 0 }
    ],
    scoring: {
      A: { EI: 0, SN: 1, TF: 1, JP: 3 },
      B: { EI: 2, SN: 1, TF: 0, JP: -3 },
      C: { EI: 0, SN: 2, TF: 0, JP: 1 },
      D: { EI: -1, SN: -2, TF: 0, JP: -1 }
    },
    followup: {
      strong_J: "JP_ADV_02",
      strong_P: "JP_ADV_03",
      neutral: "JP_ADV_04"
    }
  },
  {
    id: "JP_ADV_02",
    dimension: "JP",
    subDimension: ["J", "P"],
    weight: 3,
    difficulty: 2,
    cognitiveFunctions: ["Te", "Ti"],
    biasTag: "social_desirability",
    text: "Everything has gone wrong at work and everyone is panicking. How do you naturally act?",
    options: [
      { label: "A", text: "I take charge immediately, tell everyone what to do, and force a plan.", value: 0 },
      { label: "B", text: "I zone in and fix problems one by one as they happen, thinking on my feet.", value: 0 },
      { label: "C", text: "I stay out of the panic and quietly figure out exactly why it broke first.", value: 0 },
      { label: "D", text: "I calm everyone down so we can work together to figure it out.", value: 0 }
    ],
    scoring: {
      A: { EI: 2, SN: -1, TF: 2, JP: 3 },
      B: { EI: 0, SN: 1, TF: 1, JP: -3 },
      C: { EI: -2, SN: 1, TF: 2, JP: -1 },
      D: { EI: 2, SN: 0, TF: -2, JP: -2 }
    },
    followup: {
      strong_J: null,
      strong_P: null,
      neutral: null
    }
  },
  {
    id: "JP_ADV_03",
    dimension: "JP",
    subDimension: ["J", "P"],
    weight: 3,
    difficulty: 3,
    cognitiveFunctions: ["Ne", "Ni"],
    biasTag: "consistency_trap",
    text: "You learn that a strong opinion you have held for years is totally wrong. How does it feel?",
    options: [
      { label: "A", text: "It feels terrible. I need to quickly figure out what the truth is to feel stable again.", value: 0 },
      { label: "B", text: "It feels exciting! Being wrong means I get to learn something totally new.", value: 0 },
      { label: "C", text: "I doubt the new information. I need to do heavy research before changing my mind.", value: 0 },
      { label: "D", text: "It's fine. I can accept that things are confusing and maybe nothing is 100% true.", value: 0 }
    ],
    scoring: {
      A: { EI: -1, SN: 2, TF: 0, JP: 3 },
      B: { EI: 1, SN: 3, TF: 0, JP: -3 },
      C: { EI: 0, SN: -1, TF: 2, JP: 2 },
      D: { EI: 0, SN: 1, TF: -1, JP: -3 }
    },
    followup: {
      strong_J: null,
      strong_P: null,
      neutral: null
    }
  },
  {
    id: "JP_ADV_04",
    dimension: "JP",
    subDimension: ["J", "P"],
    weight: 4,
    difficulty: 4,
    cognitiveFunctions: ["Si", "Se", "Ni", "Ne"],
    biasTag: "none",
    text: "You have exactly two weeks to finish a huge creative project. How do you do it?",
    options: [
      { label: "A", text: "I figure out exactly what I need to do each day, and finish a few days early.", value: 0 },
      { label: "B", text: "I usually wait until the very last minute so the panic forces me to work fast.", value: 0 },
      { label: "C", text: "I spend 12 days just thinking about ideas, and then scramble to build it in 2 days.", value: 0 },
      { label: "D", text: "I make a basic outline right away, and then slowly tweak it until time is up.", value: 0 }
    ],
    scoring: {
      A: { EI: 0, SN: -1, TF: 2, JP: 3 },
      B: { EI: 1, SN: 1, TF: 0, JP: -2 },
      C: { EI: -1, SN: 3, TF: 0, JP: -3 },
      D: { EI: 0, SN: 1, TF: 1, JP: 2 }
    },
    followup: {
      strong_J: "JP_ADV_05",
      strong_P: null,
      neutral: null
    }
  },
  {
    id: "JP_ADV_05",
    dimension: "JP",
    subDimension: ["J", "P"],
    weight: 2,
    difficulty: 2,
    cognitiveFunctions: ["Te", "Fi"],
    biasTag: "none",
    text: "When you look back at a time in your life when you had no plans and just 'went with the flow', what do you think?",
    options: [
      { label: "A", text: "It was a waste of time. I could have gotten so much more done if I was organized.", value: 0 },
      { label: "B", text: "It was the best. I felt like I was really being my true, happy self.", value: 0 },
      { label: "C", text: "It was a good learning experience that helped me become more disciplined today.", value: 0 },
      { label: "D", text: "I miss it sometimes when my current life gets too stressful and busy.", value: 0 }
    ],
    scoring: {
      A: { EI: 0, SN: -1, TF: 2, JP: 3 },
      B: { EI: -1, SN: 1, TF: -2, JP: -3 },
      C: { EI: 1, SN: 1, TF: 1, JP: 1 },
      D: { EI: 0, SN: 1, TF: -1, JP: -1 }
    },
    followup: {
      strong_J: null,
      strong_P: null,
      neutral: null
    }
  }
];

const DIMENSION_STARTERS = {
  EI: ["EI_ADV_01", "EI_ADV_02"],
  SN: ["SN_ADV_01", "SN_ADV_02"],
  TF: ["TF_ADV_01", "TF_ADV_02"],
  JP: ["JP_ADV_01", "JP_ADV_02"]
};

const QUESTION_MAP = QUESTIONS.reduce((map, q) => {
  map[q.id] = q;
  return map;
}, {});

export { QUESTIONS, DIMENSION_STARTERS, QUESTION_MAP };
