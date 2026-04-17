import type { AvailabilitySlot, Navigator } from "@/types";

function buildSlots(seed: number): AvailabilitySlot[] {
  const slots: AvailabilitySlot[] = [];
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  const hourMenus = [
    [9, 11, 14, 17],
    [10, 13, 16],
    [8, 12, 15, 18],
    [11, 14, 19],
    [9, 13, 16, 20],
    [10, 15],
    [9, 11, 14, 17, 19],
  ];
  for (let d = 1; d <= 7; d++) {
    const day = new Date(base);
    day.setDate(day.getDate() + d);
    const hours = hourMenus[(seed + d) % hourMenus.length];
    hours.forEach((h, i) => {
      const dt = new Date(day);
      dt.setHours(h, (seed + i) % 2 === 0 ? 0 : 30, 0, 0);
      slots.push({
        id: `slot-${seed}-${d}-${i}`,
        startsAt: dt.toISOString(),
        durationMin: 50,
      });
    });
  }
  return slots;
}

export const NAVIGATORS: Navigator[] = [
  {
    id: "n1",
    name: "Sofía Alvarez",
    photoUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80&auto=format&fit=crop",
    tagline: "Helping Latin Americans feel at home in Europe",
    fromCountry: { code: "AR", name: "Argentina", flag: "🇦🇷" },
    livesInCountry: { code: "ES", name: "Spain", flag: "🇪🇸" },
    languages: ["Spanish", "English", "Portuguese"],
    specialties: ["Expat adjustment", "Identity & belonging", "Burnout"],
    certifications: ["ICF-PCC", "SIETAR"],
    yearsExperience: 9,
    hourlyRateUsd: 120,
    sessionLengthMin: 50,
    rating: 4.9,
    reviewCount: 128,
    bio: [
      "Sofía moved from Buenos Aires to Barcelona in 2015 and spent three years figuring out — the hard way — what it means to rebuild a life in a new culture.",
      "Today she coaches Latin American professionals through that exact transition: language fatigue, re-forming identity, navigating European workplaces, and learning when to hold on to home and when to let a version of yourself go.",
    ],
    approach:
      "Warm but direct. Blends ICF-certified coaching with intercultural frameworks from SIETAR. Expect homework between sessions and an honest mirror during them.",
    availabilitySlots: buildSlots(1),
    reviewIds: ["r1", "r2"],
  },
  {
    id: "n2",
    name: "Arjun Mehta",
    photoUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&auto=format&fit=crop",
    tagline: "Career and mindset coach for South Asian expats in tech",
    fromCountry: { code: "IN", name: "India", flag: "🇮🇳" },
    livesInCountry: { code: "US", name: "United States", flag: "🇺🇸" },
    languages: ["English", "Hindi", "Tamil"],
    specialties: ["Tech career abroad", "Visa & immigration stress", "Mindfulness"],
    certifications: ["ICF-ACC", "NBHWC", "CQ"],
    yearsExperience: 7,
    hourlyRateUsd: 140,
    sessionLengthMin: 50,
    rating: 4.8,
    reviewCount: 94,
    bio: [
      "Arjun spent a decade in engineering leadership at Bay Area companies before training as a coach. He understands both the visa spreadsheet and the panic attack at 3am.",
      "He works with software engineers, PMs, and founders from South Asia navigating US tech culture — from negotiation to identity to the specific loneliness of golden-handcuff H1B life.",
    ],
    approach:
      "Structured and analytical with a strong mindfulness backbone. Uses the NBHWC behavior-change model plus CQ frameworks.",
    availabilitySlots: buildSlots(2),
    reviewIds: ["r3", "r4"],
  },
  {
    id: "n3",
    name: "Leila Haddad",
    photoUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80&auto=format&fit=crop",
    tagline: "Trauma-informed therapist for MENA diaspora",
    fromCountry: { code: "LB", name: "Lebanon", flag: "🇱🇧" },
    livesInCountry: { code: "CA", name: "Canada", flag: "🇨🇦" },
    languages: ["Arabic", "English", "French"],
    specialties: ["Cultural grief", "Trauma", "Family of origin"],
    certifications: ["LCSW", "CCTP", "SIETAR"],
    yearsExperience: 12,
    hourlyRateUsd: 180,
    sessionLengthMin: 50,
    rating: 5.0,
    reviewCount: 76,
    bio: [
      "Leila is a licensed clinical social worker in Ontario and a certified clinical trauma professional. She works with clients from the MENA diaspora carrying displacement, war, and inherited grief.",
      "Her sessions are slow, deliberate, and never rush the part of you that isn't ready to let go of home yet.",
    ],
    approach:
      "Trauma-informed and attachment-based. EMDR available on request. Cultural humility is the non-negotiable.",
    availabilitySlots: buildSlots(3),
    reviewIds: ["r5"],
  },
  {
    id: "n4",
    name: "Finn Carlsen",
    photoUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80&auto=format&fit=crop",
    tagline: "Rebuilding your social life after a move",
    fromCountry: { code: "DK", name: "Denmark", flag: "🇩🇰" },
    livesInCountry: { code: "NL", name: "Netherlands", flag: "🇳🇱" },
    languages: ["English", "Danish", "Dutch"],
    specialties: ["Friendship & community", "Expat loneliness", "Routines"],
    certifications: ["ICF-PCC"],
    yearsExperience: 6,
    hourlyRateUsd: 95,
    sessionLengthMin: 50,
    rating: 4.7,
    reviewCount: 61,
    bio: [
      "Finn coaches adults who moved countries for work or love and realised, six months in, that their calendar is weirdly empty.",
      "He has helped 200+ clients build a genuinely connected life in their new city without turning it into another productivity project.",
    ],
    approach:
      "Action-oriented. Expect a weekly 'social sprint' and gentle but real accountability.",
    availabilitySlots: buildSlots(4),
    reviewIds: ["r6"],
  },
  {
    id: "n5",
    name: "Grace Adeyemi",
    photoUrl:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800&q=80&auto=format&fit=crop",
    tagline: "Culturally fluent therapy for African diaspora",
    fromCountry: { code: "NG", name: "Nigeria", flag: "🇳🇬" },
    livesInCountry: { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
    languages: ["English", "Yoruba"],
    specialties: ["Racial & cultural identity", "Career", "Family expectations"],
    certifications: ["LPC", "CCTP", "SIETAR"],
    yearsExperience: 10,
    hourlyRateUsd: 160,
    sessionLengthMin: 50,
    rating: 4.9,
    reviewCount: 102,
    bio: [
      "Grace is a licensed professional counselor based in London, supporting clients from the African diaspora across the UK and Europe.",
      "She works at the intersection of cultural identity, professional ambition, and the quiet cost of being the 'only one in the room'.",
    ],
    approach:
      "Integrative: CBT, narrative therapy, and anti-oppressive practice. Warm, unhurried, and unafraid of the hard conversations.",
    availabilitySlots: buildSlots(5),
    reviewIds: ["r7"],
  },
  {
    id: "n6",
    name: "Valeria Rossi",
    photoUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80&auto=format&fit=crop",
    tagline: "Career re-identity coach for LATAM → US moves",
    fromCountry: { code: "CL", name: "Chile", flag: "🇨🇱" },
    livesInCountry: { code: "US", name: "United States", flag: "🇺🇸" },
    languages: ["Spanish", "English"],
    specialties: ["Career re-identity", "Interview prep", "Imposter syndrome"],
    certifications: ["ICF-PCC", "CQ"],
    yearsExperience: 8,
    hourlyRateUsd: 150,
    sessionLengthMin: 50,
    rating: 4.9,
    reviewCount: 87,
    bio: [
      "Valeria is a former head of people at two Latin American scale-ups who became a coach after her own move to NYC humbled her.",
      "She specialises in helping senior LATAM professionals reposition their careers in the US without losing themselves in translation.",
    ],
    approach:
      "Structured reframing of career narrative + practical US market coaching. You will rewrite your resume and your story.",
    availabilitySlots: buildSlots(6),
    reviewIds: ["r8"],
  },
  {
    id: "n7",
    name: "Min-ji Park",
    photoUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&q=80&auto=format&fit=crop",
    tagline: "Korean-Australian cultural fluency & belonging",
    fromCountry: { code: "KR", name: "South Korea", flag: "🇰🇷" },
    livesInCountry: { code: "AU", name: "Australia", flag: "🇦🇺" },
    languages: ["Korean", "English"],
    specialties: ["Belonging", "Third culture adults", "Family expectations"],
    certifications: ["ICF-ACC", "SIETAR", "CQ"],
    yearsExperience: 5,
    hourlyRateUsd: 110,
    sessionLengthMin: 50,
    rating: 4.8,
    reviewCount: 54,
    bio: [
      "Min-ji moved to Melbourne at 12 and spent her 20s carrying both cultures a little awkwardly. Her coaching practice grew out of that specific kind of in-between.",
      "She works with Korean-Australians and wider East Asian diaspora navigating family expectations, cultural code-switching and identity at work.",
    ],
    approach:
      "Strengths-based coaching with a cultural intelligence lens. Bilingual sessions in Korean and English.",
    availabilitySlots: buildSlots(7),
    reviewIds: ["r9"],
  },
  {
    id: "n8",
    name: "Diogo Ferreira",
    photoUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80&auto=format&fit=crop",
    tagline: "Mindfulness & family coaching for Brazilian expats",
    fromCountry: { code: "BR", name: "Brazil", flag: "🇧🇷" },
    livesInCountry: { code: "PT", name: "Portugal", flag: "🇵🇹" },
    languages: ["Portuguese", "English", "Spanish"],
    specialties: ["Cross-cultural parenting", "Couples abroad", "Mindfulness"],
    certifications: ["NBHWC", "ICF-ACC"],
    yearsExperience: 6,
    hourlyRateUsd: 100,
    sessionLengthMin: 50,
    rating: 4.7,
    reviewCount: 70,
    bio: [
      "Diogo moved from São Paulo to Lisbon with a partner and two kids. He turned that chaotic first year into a coaching practice for families making the same leap.",
      "He focuses on couples and parents finding each other again after the logistics of the move are done.",
    ],
    approach:
      "Mindfulness-based with real, practical parenting/relationship homework. Sessions available as couple or individual.",
    availabilitySlots: buildSlots(8),
    reviewIds: ["r10"],
  },
  {
    id: "n9",
    name: "Ines Kowalski",
    photoUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80&auto=format&fit=crop",
    tagline: "Eastern European identity & resilience coach",
    fromCountry: { code: "PL", name: "Poland", flag: "🇵🇱" },
    livesInCountry: { code: "DE", name: "Germany", flag: "🇩🇪" },
    languages: ["Polish", "English", "German", "Russian"],
    specialties: ["Identity", "Resilience", "Displacement"],
    certifications: ["LMFT", "SIETAR"],
    yearsExperience: 11,
    hourlyRateUsd: 150,
    sessionLengthMin: 50,
    rating: 4.9,
    reviewCount: 89,
    bio: [
      "Ines is a licensed marriage and family therapist in Berlin working with Eastern European clients across Germany and Austria.",
      "Her work is shaped by her own family story of displacement and return. She is gentle with the parts of you still in survival mode.",
    ],
    approach:
      "Systemic family therapy rooted in intercultural practice. Confidential and unhurried.",
    availabilitySlots: buildSlots(9),
    reviewIds: ["r11"],
  },
  {
    id: "n10",
    name: "Rafael Ortiz",
    photoUrl:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=800&q=80&auto=format&fit=crop",
    tagline: "Latino life-design coach in the US South",
    fromCountry: { code: "CO", name: "Colombia", flag: "🇨🇴" },
    livesInCountry: { code: "US", name: "United States", flag: "🇺🇸" },
    languages: ["Spanish", "English"],
    specialties: ["Life design", "Money mindset", "Belonging"],
    certifications: ["ICF-PCC", "NBHWC"],
    yearsExperience: 9,
    hourlyRateUsd: 130,
    sessionLengthMin: 50,
    rating: 4.9,
    reviewCount: 95,
    bio: [
      "Rafael coaches Latin American professionals settling into Miami, Houston and Atlanta. Expect a bilingual space that doesn't flatten your culture to fit.",
      "He blends life design with frank money conversations — the ones we don't usually have with Latino families.",
    ],
    approach:
      "Design-thinking meets coaching. Every client leaves with a one-page life prototype.",
    availabilitySlots: buildSlots(10),
    reviewIds: ["r12"],
  },
  {
    id: "n11",
    name: "Hana Sato",
    photoUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80&auto=format&fit=crop",
    tagline: "Bilingual therapy for Japanese-speakers abroad",
    fromCountry: { code: "JP", name: "Japan", flag: "🇯🇵" },
    livesInCountry: { code: "CA", name: "Canada", flag: "🇨🇦" },
    languages: ["Japanese", "English"],
    specialties: ["Anxiety", "Perfectionism", "Culture shock"],
    certifications: ["LPC", "CCTP"],
    yearsExperience: 8,
    hourlyRateUsd: 170,
    sessionLengthMin: 50,
    rating: 5.0,
    reviewCount: 64,
    bio: [
      "Hana is a licensed counselor in Vancouver offering sessions in Japanese and English. She works with clients on anxiety, perfectionism and identity.",
      "Her Japanese-language practice is one of very few in North America that is both clinically licensed and culturally native.",
    ],
    approach:
      "CBT and compassion-focused therapy. Japanese-first space when you need it.",
    availabilitySlots: buildSlots(11),
    reviewIds: ["r13"],
  },
  {
    id: "n12",
    name: "Yasmine Cherif",
    photoUrl:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&q=80&auto=format&fit=crop",
    tagline: "North African women navigating life in France",
    fromCountry: { code: "MA", name: "Morocco", flag: "🇲🇦" },
    livesInCountry: { code: "FR", name: "France", flag: "🇫🇷" },
    languages: ["French", "Arabic", "English"],
    specialties: ["Women & identity", "Family expectations", "Career abroad"],
    certifications: ["LMFT", "SIETAR"],
    yearsExperience: 10,
    hourlyRateUsd: 140,
    sessionLengthMin: 50,
    rating: 4.9,
    reviewCount: 71,
    bio: [
      "Yasmine supports North African women building careers and lives in France without performing a version of themselves they don't recognise.",
      "Her work is warm, political when it needs to be, and deeply respectful of the women who came before you.",
    ],
    approach:
      "Narrative therapy with a strong feminist and intercultural lens.",
    availabilitySlots: buildSlots(12),
    reviewIds: ["r14"],
  },
  {
    id: "n13",
    name: "Liam O'Connor",
    photoUrl:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&q=80&auto=format&fit=crop",
    tagline: "Cross-cultural parenting coach for global families",
    fromCountry: { code: "IE", name: "Ireland", flag: "🇮🇪" },
    livesInCountry: { code: "SG", name: "Singapore", flag: "🇸🇬" },
    languages: ["English"],
    specialties: ["Cross-cultural parenting", "Third culture kids", "Relocations"],
    certifications: ["ICF-PCC", "CQ"],
    yearsExperience: 12,
    hourlyRateUsd: 155,
    sessionLengthMin: 50,
    rating: 4.8,
    reviewCount: 58,
    bio: [
      "Liam has relocated four times with his family across Asia and Europe. He coaches parents and couples raising 'third culture' kids.",
      "He helps global families agree on the values they're carrying, the ones they're letting go, and how to explain both to a seven-year-old.",
    ],
    approach:
      "Pragmatic coaching with CQ frameworks and explicit family charters.",
    availabilitySlots: buildSlots(13),
    reviewIds: ["r15"],
  },
  {
    id: "n14",
    name: "Aarav Desai",
    photoUrl:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&q=80&auto=format&fit=crop",
    tagline: "Coaching for Middle East relocations & returnees",
    fromCountry: { code: "IN", name: "India", flag: "🇮🇳" },
    livesInCountry: { code: "AE", name: "United Arab Emirates", flag: "🇦🇪" },
    languages: ["English", "Hindi", "Arabic"],
    specialties: ["Gulf relocations", "Returnees", "Money & admin"],
    certifications: ["ICF-ACC", "CQ"],
    yearsExperience: 6,
    hourlyRateUsd: 115,
    sessionLengthMin: 50,
    rating: 4.8,
    reviewCount: 49,
    bio: [
      "Aarav coaches professionals moving to and from the Gulf. He knows the contract, the paperwork, and the silent weight of the first month in Dubai.",
      "He also works with returnees heading back to India or Pakistan after years abroad, a move even less understood than the first one.",
    ],
    approach:
      "Short-cycle coaching sprints (6 sessions) with explicit transition milestones.",
    availabilitySlots: buildSlots(14),
    reviewIds: ["r16"],
  },
];

export const NAVIGATOR_BY_ID = Object.fromEntries(
  NAVIGATORS.map((n) => [n.id, n]),
);
