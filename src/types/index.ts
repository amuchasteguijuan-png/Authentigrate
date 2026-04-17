export type CertificationCode =
  | "ICF-ACC"
  | "ICF-PCC"
  | "ICF-MCC"
  | "NBHWC"
  | "LMFT"
  | "LPC"
  | "LCSW"
  | "CCTP"
  | "SIETAR"
  | "CQ";

export interface Certification {
  code: CertificationCode;
  shortLabel: string;
  fullName: string;
  issuer: string;
  description: string;
}

export interface Review {
  id: string;
  navigatorId: string;
  authorName: string;
  authorLocation: string;
  rating: number;
  body: string;
  createdAt: string;
}

export interface AvailabilitySlot {
  id: string;
  /** ISO date, e.g. 2026-04-18T14:00:00-03:00 */
  startsAt: string;
  durationMin: number;
}

export interface Navigator {
  id: string;
  name: string;
  photoUrl: string;
  tagline: string;
  fromCountry: { code: string; name: string; flag: string };
  livesInCountry: { code: string; name: string; flag: string };
  languages: string[];
  specialties: string[];
  certifications: CertificationCode[];
  yearsExperience: number;
  hourlyRateUsd: number;
  sessionLengthMin: number;
  rating: number;
  reviewCount: number;
  bio: string[];
  approach: string;
  availabilitySlots: AvailabilitySlot[];
  reviewIds: string[];
}

export type ContentCategory =
  | "Expat life"
  | "Mindfulness"
  | "Career abroad"
  | "Relationships"
  | "Language & identity"
  | "Money & admin";

export type ContentType = "article" | "video";

export interface ContentItem {
  id: string;
  type: ContentType;
  title: string;
  excerpt: string;
  category: ContentCategory;
  coverUrl: string;
  author: string;
  authorAvatar: string;
  readMinutes?: number;
  videoDurationSec?: number;
  body: string[];
  publishedAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
}
