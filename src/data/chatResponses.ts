export interface ResponseGroup {
  /** Keywords that trigger this group (case-insensitive, substring match) */
  keywords: string[];
  responses: string[];
}

export const RESPONSE_GROUPS: ResponseGroup[] = [
  {
    keywords: ["hello", "hi ", "hey", "hola", "good morning", "good evening"],
    responses: [
      "Hey, welcome. I'm your AI Cultural Navigator — think of me as a free companion while you explore real human navigators on the platform. What's on your mind today?",
      "Hi there. I'm here to listen. Is there something specific about your move or life abroad that's weighing on you, or do you just want a place to think out loud?",
    ],
  },
  {
    keywords: ["homesick", "miss home", "missing home", "i miss"],
    responses: [
      "Homesickness is one of the most under-named emotions in expat life. What specifically are you missing right now — a person, a place, a kind of day?",
      "That ache is real, and it doesn't mean you made the wrong choice. Can you tell me more about what triggered it today?",
      "Grief for home isn't weakness. Try this: write down three specific things you miss — not 'home', but the bench, the bread, the voice. Naming loosens the grip. Want to try one?",
    ],
  },
  {
    keywords: ["lonely", "alone", "no friends", "isolation", "isolated"],
    responses: [
      "Loneliness after a move is almost always structural, not personal. Your calendar emptied, you haven't refilled it yet, and the new city takes longer to warm up than anyone warns you. Do you have even one weekly 'recurring exposure' — a class, a bar, a coworking?",
      "I hear you. Most expats I'd point you to would say: don't try to meet more people, try to see the same 10 people more often. Is there a regular event you could commit to for six weeks?",
      "That's heavy. It's worth saying: this is one of the most common reasons people book a human navigator. If you want, I can point you to coaches who specialise in rebuilding social life abroad.",
    ],
  },
  {
    keywords: ["visa", "immigration", "paperwork", "residency", "permit"],
    responses: [
      "Visa stress is its own flavor of anxiety. Your body doesn't know the difference between 'waiting for biometrics' and 'genuine threat'. A grounding practice before your appointment can actually help — want me to walk you through one?",
      "The admin tax of moving countries is real. How urgent is the thing you're dealing with — is it a deadline, an interview, or a longer waiting game?",
    ],
  },
  {
    keywords: ["work", "job", "career", "boss", "coworker", "colleague", "salary"],
    responses: [
      "Working in a new country adds a cultural layer on top of every normal work headache. What feels off — the communication style, the expectations, or something more specific?",
      "Tell me more. Is this about navigating cultural differences at work, negotiating an offer, or something about your own confidence right now?",
      "A lot of my clients' 'career issues' abroad are really identity issues in a trench coat. What did this used to look like in your home country?",
    ],
  },
  {
    keywords: ["language", "accent", "speaking", "speak"],
    responses: [
      "Language fatigue is real and rarely talked about. Operating in a second language all day can burn the same cognitive fuel as a full extra job. Where are you on that right now — early, stuck, plateaued?",
      "Your accent is not a performance review. It carries information about you, yes — but not about your intelligence. What's happening that made you bring it up today?",
    ],
  },
  {
    keywords: ["partner", "relationship", "husband", "wife", "boyfriend", "girlfriend", "marriage"],
    responses: [
      "Relocations rarely hit both people in a couple at the same speed. One partner usually adapts faster. If that's what's happening, naming the asymmetry out loud is step one. What does it look like between you two right now?",
      "That's such common expat territory. Are you asking as a couple (both of you moved) or are you navigating a relationship with someone local / back home?",
    ],
  },
  {
    keywords: ["kid", "kids", "child", "children", "parenting", "son", "daughter"],
    responses: [
      "Raising kids across cultures is its own thing — third culture kids grow up with a different relationship to 'home' than either of their parents had. What's coming up for you as a parent right now?",
      "Cross-cultural parenting often looks like a constant re-negotiation of invisible rules. Is there a specific moment or conversation you're wrestling with?",
    ],
  },
  {
    keywords: ["anxious", "anxiety", "panic", "overwhelm", "overwhelmed", "stressed", "stress"],
    responses: [
      "Okay, slow breath first. Anxiety loves to catastrophise when you've just added 'new country' to the equation. Can you tell me what's happening in your body right now, and what you were doing just before it started?",
      "I'm here. Expat anxiety often spikes around specific triggers — a bureaucratic appointment, a social event, a call home. Is there a specific thing that set this off, or is it diffuse?",
      "That sounds hard. If it's intense or persistent, please consider booking a licensed navigator — several of ours are clinical therapists. Want me to point you to someone in your region?",
    ],
  },
  {
    keywords: ["money", "expensive", "rent", "afford", "send money", "family"],
    responses: [
      "Money across borders is never just math. It carries guilt, obligation, generosity, family stories. Which of those is loudest for you right now?",
      "That's a common knot. Do you want to think out loud about the numbers, or about what the numbers mean?",
    ],
  },
  {
    keywords: ["identity", "belonging", "who am i", "myself", "don't fit", "dont fit"],
    responses: [
      "Identity questions abroad are normal and often the most generative ones. You are 100% of both cultures, not a percentage split. What's coming up for you?",
      "The 'I don't fit anywhere anymore' feeling is almost a rite of passage. Can you tell me when it hits hardest — with family, at work, alone?",
    ],
  },
  {
    keywords: ["book", "human", "real coach", "real navigator", "pay", "therapist"],
    responses: [
      "Yes — at some point most people outgrow a chatbot. Head to the Discover tab; I'd specifically look at navigators who match your home country or language. Want me to narrow by a specialty you care about?",
      "Smart move. I can keep you company but I'm not a substitute for a licensed human. Browse the navigators — many offer a free 15-minute intro call.",
    ],
  },
  {
    keywords: ["thank", "thanks", "grateful"],
    responses: [
      "Anytime. I'm here whenever you want to think out loud.",
      "That means a lot — though full credit goes to you for showing up for yourself today.",
    ],
  },
  {
    keywords: ["sad", "cry", "crying", "depressed", "down"],
    responses: [
      "I'm really sorry you're carrying that. Would it help to sit with what's underneath it, or do you need something more practical right now — a grounding exercise, or a suggestion for a licensed human navigator?",
      "Thank you for trusting me with that. If you're feeling really low, please consider reaching out to a licensed therapist — several on this platform are clinicians. I can point you to one if you'd like.",
    ],
  },
];

export const FALLBACK_RESPONSES = [
  "Tell me more — what's behind that?",
  "That's interesting. How long have you been sitting with this?",
  "I'm listening. What would 'better' look like, even a little?",
  "Say more. Are you looking for a sounding board right now, or an outside perspective?",
  "Got it. What makes today different from a week ago on this topic?",
];

export const SUGGESTED_PROMPTS = [
  "I feel homesick today",
  "I'm anxious about a visa appointment",
  "How do I make friends in a new city?",
  "I don't know who I am anymore",
  "Help me negotiate a job offer abroad",
];

export const UPSELL_AFTER_TURNS = 6;
