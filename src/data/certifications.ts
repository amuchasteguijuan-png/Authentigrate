import type { Certification, CertificationCode } from "@/types";

export const CERTIFICATIONS: Record<CertificationCode, Certification> = {
  "ICF-ACC": {
    code: "ICF-ACC",
    shortLabel: "ICF ACC",
    fullName: "Associate Certified Coach",
    issuer: "International Coaching Federation",
    description: "Entry-level ICF credential requiring 100+ hours of coaching experience.",
  },
  "ICF-PCC": {
    code: "ICF-PCC",
    shortLabel: "ICF PCC",
    fullName: "Professional Certified Coach",
    issuer: "International Coaching Federation",
    description: "Mid-level ICF credential with 500+ hours of coaching experience.",
  },
  "ICF-MCC": {
    code: "ICF-MCC",
    shortLabel: "ICF MCC",
    fullName: "Master Certified Coach",
    issuer: "International Coaching Federation",
    description: "Highest ICF credential, 2,500+ hours of coaching.",
  },
  NBHWC: {
    code: "NBHWC",
    shortLabel: "NBHWC",
    fullName: "National Board Certified Health & Wellness Coach",
    issuer: "National Board for Health & Wellness Coaching",
    description: "Board-certified coaching for health behavior change.",
  },
  LMFT: {
    code: "LMFT",
    shortLabel: "LMFT",
    fullName: "Licensed Marriage & Family Therapist",
    issuer: "State licensing board (US)",
    description: "State-licensed clinician specialising in relational therapy.",
  },
  LPC: {
    code: "LPC",
    shortLabel: "LPC",
    fullName: "Licensed Professional Counselor",
    issuer: "State licensing board (US)",
    description: "State-licensed mental health counselor.",
  },
  LCSW: {
    code: "LCSW",
    shortLabel: "LCSW",
    fullName: "Licensed Clinical Social Worker",
    issuer: "State licensing board (US)",
    description: "State-licensed clinician with clinical social work training.",
  },
  CCTP: {
    code: "CCTP",
    shortLabel: "CCTP",
    fullName: "Certified Clinical Trauma Professional",
    issuer: "IATP",
    description: "Specialised training in trauma-informed care.",
  },
  SIETAR: {
    code: "SIETAR",
    shortLabel: "SIETAR",
    fullName: "SIETAR Professional Member",
    issuer: "Society for Intercultural Education, Training & Research",
    description: "Practitioner member of the global intercultural community.",
  },
  CQ: {
    code: "CQ",
    shortLabel: "CQ Certified",
    fullName: "Cultural Intelligence Certified Facilitator",
    issuer: "Cultural Intelligence Center",
    description: "Certified to assess and coach cultural intelligence (CQ).",
  },
};

export const CERTIFICATION_LIST: Certification[] = Object.values(CERTIFICATIONS);
