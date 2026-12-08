const dreamSymbols = [
  {
    name: "Flying",
    keywords: ["fly", "flies", "flying", "flew", "flown", "soar", "soared", "soaring", "float", "floated", "floating", "hover", "hovering"],
    interpretation: "Flying is sometimes associated with freedom, possibility, or the wish to rise above a limitation.",
    question: "Did flying make you feel free, or did it feel frightening?",
    emotionNotes: {
      Afraid: "One possible interpretation is that a new freedom also feels a little out of control.",
      Excited: "Excitement while flying is sometimes linked to ambition or a sense that something new is opening up."
    }
  },
  {
    name: "Falling",
    keywords: ["fall", "falls", "falling", "fell", "fallen", "drop", "dropped", "dropping", "plunge", "plunged", "tumble", "tumbled", "tumbling"],
    interpretation: "Falling is sometimes associated with a sense of losing control, insecurity, or letting go of something.",
    question: "You might reflect on whether any part of your life feels unsteady right now.",
    emotionNotes: {
      Peaceful: "Feeling calm while falling could suggest acceptance, or a readiness to let go."
    }
  },
  {
    name: "Water",
    keywords: ["water", "waters", "river", "rivers", "lake", "lakes", "rain", "raining", "pool", "stream", "flood", "flooded", "flooding", "swim", "swam", "swimming", "drown", "drowning", "drowned"],
    interpretation: "Water is often used as a symbol for emotions, change, or the flow of life. Calm and rough water can carry very different feelings.",
    question: "Was the water calm, moving, or overwhelming, and how did you feel near it?"
  },
  {
    name: "Ocean",
    keywords: ["ocean", "oceans", "sea", "seas", "waves", "wave", "beach", "shore", "tide"],
    interpretation: "The ocean is sometimes associated with the vast, deep parts of ourselves, or with feelings that seem too big to fully see.",
    question: "Did the ocean feel inviting, endless, or threatening?"
  },
  {
    name: "Fire",
    keywords: ["fire", "fires", "flame", "flames", "burn", "burning", "burned", "burnt", "smoke", "blaze"],
    interpretation: "Fire is sometimes associated with passion, anger, transformation, or something that feels urgent.",
    question: "Was the fire warming and bright, or destructive and out of control?"
  },
  {
    name: "Being Chased",
    keywords: ["chase", "chased", "chasing", "pursued", "pursuing", "hunted", "hunting me", "followed me", "following me", "after me"],
    interpretation: "One possible interpretation of being chased is avoidance: a problem, feeling, or decision that is hard to face.",
    question: "If you turned around to face whatever was chasing you, what do you imagine it would be?"
  },
  {
    name: "Teeth",
    keywords: ["teeth", "tooth", "molar", "molars", "dentist"],
    interpretation: "Dreams about teeth are sometimes associated with concerns about appearance, communication, or confidence.",
    question: "You might reflect on whether you have been thinking about how others see you."
  },
  {
    name: "Animals",
    keywords: ["animal", "animals", "dog", "dogs", "cat", "cats", "wolf", "wolves", "bear", "bears", "lion", "lions", "horse", "horses", "bird", "birds", "deer", "fox", "spider", "spiders"],
    interpretation: "Animals are sometimes associated with instincts and natural impulses. Whether the animal felt friendly or wild may shape what it means to you.",
    question: "What qualities do you personally associate with the animal you saw?"
  },
  {
    name: "Snakes",
    keywords: ["snake", "snakes", "serpent", "serpents", "viper", "cobra", "python"],
    interpretation: "Snakes are an ancient symbol with mixed associations: hidden threats, but also healing, renewal, and transformation.",
    question: "Did the snake feel threatening, or was it simply present?"
  },
  {
    name: "Houses",
    keywords: ["house", "houses", "home", "homes", "room", "rooms", "building", "apartment", "attic", "basement", "bedroom"],
    interpretation: "One possible interpretation is that a house reflects the self, with different rooms standing for different parts of your life or memories.",
    question: "Did you recognise the house? Which room stood out to you?"
  },
  {
    name: "Doors",
    keywords: ["door", "doors", "doorway", "gate", "gates", "entrance", "locked", "unlocked", "key", "keys"],
    interpretation: "Doors are sometimes associated with opportunities, transitions, and choices, or with something being kept closed off.",
    question: "Was the door open, closed, or locked, and did you want to go through it?"
  },
  {
    name: "Stairs",
    keywords: ["stair", "stairs", "staircase", "steps", "ladder", "climb", "climbed", "climbing", "escalator"],
    interpretation: "Stairs are sometimes associated with progress and effort. Going up and going down may feel very different.",
    question: "Were you climbing up or going down, and did it feel easy or difficult?"
  },
  {
    name: "Darkness",
    keywords: ["dark", "darker", "darkness", "shadow", "shadows", "pitch black", "blackness"],
    interpretation: "Darkness is sometimes associated with the unknown, uncertainty, or parts of ourselves that have not been explored yet.",
    question: "What do you imagine was hidden in the darkness?",
    emotionNotes: {
      Curious: "Curiosity about the dark could suggest a readiness to explore something unfamiliar."
    }
  },
  {
    name: "Light",
    keywords: ["light", "lights", "glow", "glowing", "shine", "shining", "bright", "sunlight", "sunrise", "candle", "lamp"],
    interpretation: "Light is sometimes associated with clarity, hope, understanding, or guidance.",
    question: "Where was the light coming from, and did you move toward it?"
  },
  {
    name: "Death",
    keywords: ["death", "dead", "die", "died", "dies", "dying", "funeral", "grave", "graveyard", "cemetery", "killed"],
    interpretation: "In dreams, death is often understood symbolically rather than literally. It is sometimes associated with endings, change, and new chapters.",
    question: "You might reflect on whether something in your life is ending or changing form."
  },
  {
    name: "Birth",
    keywords: ["birth", "born", "baby", "babies", "pregnant", "pregnancy", "newborn", "infant"],
    interpretation: "Birth and babies are sometimes associated with new beginnings, fresh ideas, or something that is starting to grow.",
    question: "Is there a new project, relationship, or idea you are nurturing right now?"
  },
  {
    name: "School",
    keywords: ["school", "class", "classroom", "exam", "exams", "test", "teacher", "homework", "university", "college", "lecture", "professor"],
    interpretation: "School settings are sometimes associated with feeling tested, judged, or still learning an important lesson.",
    question: "You might reflect on whether you feel evaluated or unprepared for something right now.",
    emotionNotes: {
      Anxious: "Anxiety in a school dream is very common and may echo pressure to perform."
    }
  },
  {
    name: "Being Lost",
    keywords: ["lost", "maze", "wander", "wandered", "wandering", "trapped", "stuck", "nowhere"],
    interpretation: "Feeling lost is sometimes associated with uncertainty about direction, identity, or a decision.",
    question: "Where were you trying to go, and what stopped you from getting there?"
  },
  {
    name: "Running",
    keywords: ["run", "runs", "running", "ran", "sprint", "sprinted", "sprinting", "race", "racing"],
    interpretation: "Running is sometimes associated with urgency, motivation, or a wish to escape. Running toward something and running away can feel very different.",
    question: "Were you running toward something or away from something?"
  },
  {
    name: "Forests",
    keywords: ["forest", "forests", "woods", "tree", "trees", "jungle"],
    interpretation: "Forests are sometimes associated with the unknown, mystery, or a journey of personal discovery.",
    question: "Did the forest feel magical and peaceful, or dense and confusing?"
  },
  {
    name: "Mirrors",
    keywords: ["mirror", "mirrors", "reflection", "reflections"],
    interpretation: "Mirrors are sometimes associated with self-image and self-reflection: how we see ourselves compared to how others might.",
    question: "What did you see in the mirror, and was it what you expected?"
  },
  {
    name: "Storms",
    keywords: ["storm", "storms", "stormy", "thunder", "lightning", "hurricane", "tornado", "wind", "windy"],
    interpretation: "Storms are sometimes associated with emotional turbulence, conflict, or a period of intense change that may eventually pass.",
    question: "You might reflect on whether any tension has been building up lately."
  },
  {
    name: "Cars",
    keywords: ["car", "cars", "drive", "drove", "driving", "driver", "vehicle", "bus", "train", "crash", "crashed"],
    interpretation: "Vehicles are sometimes associated with direction and control. Who is driving can matter as much as where you are going.",
    question: "Were you in control of the vehicle, or was someone else driving?"
  },
  {
    name: "Mountains",
    keywords: ["mountain", "mountains", "hill", "hills", "cliff", "cliffs", "peak", "summit", "valley"],
    interpretation: "Mountains are sometimes associated with challenges, goals, and achievement, or with obstacles that feel very large.",
    question: "Is there a goal or challenge in your life that feels like a mountain right now?"
  },
  {
    name: "Time",
    keywords: ["clock", "clocks", "late", "hourglass", "deadline", "alarm", "midnight", "hurry", "hurrying"],
    interpretation: "Clocks, lateness, and deadlines are sometimes associated with pressure or a feeling that time is running out.",
    question: "Do you feel rushed, or worried about missing something important?"
  }
];

const emotionReflections = {
  Peaceful: {
    text: "You described this dream as peaceful. You might reflect on feelings of comfort, freedom, or reassurance, and where they appear in your waking life.",
    question: "What helped this dream feel so calm?"
  },
  Happy: {
    text: "You felt happy in this dream. Joyful dreams can highlight what brings you meaning, connection, or satisfaction.",
    question: "Which moment in the dream made you happiest, and does it remind you of anything you value?"
  },
  Excited: {
    text: "This dream left you feeling excited. Excitement is sometimes associated with anticipation, energy, or hope about something ahead.",
    question: "Is there something coming up that you are looking forward to?"
  },
  Confused: {
    text: "You felt confused. Dreams often mix memories and images in unusual ways, and confusion may mirror uncertainty about a situation.",
    question: "Is there anything right now where you are unsure what to think or what to do next?"
  },
  Anxious: {
    text: "You felt anxious in this dream. Anxious dreams are common during busy or stressful periods and may echo worries you are carrying.",
    question: "What has been on your mind lately, and is there one small step that could make it feel lighter?"
  },
  Afraid: {
    text: "This dream made you feel afraid. You might reflect on uncertainty, fear, or unfamiliar situations, while remembering that a frightening dream is not a prediction.",
    question: "What part of the dream felt most threatening, and does it connect to anything you have been avoiding?"
  },
  Sad: {
    text: "You felt sad in this dream. Sad dreams can be a way of processing loss, change, or feelings that have not been fully expressed.",
    question: "Is there something or someone you have been missing lately?"
  },
  Curious: {
    text: "You felt curious. Curiosity in a dream is sometimes associated with openness, a desire to learn, or interest in something new.",
    question: "What in the dream did you most want to explore further?"
  }
};

const generalQuestions = [
  "What part of this dream felt most important to you?",
  "What does this dream mean to you personally?"
];

const noSymbolsMessage =
  "Every dream is personal. Even when familiar symbols aren't present, the emotions and experiences within a dream may be worth reflecting on.";
