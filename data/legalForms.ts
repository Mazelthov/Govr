export const LEGAL_FORMS = [
  "SARL",
  "EURL",
  "SAS",
  "SASU",
  "SA",
  "SNC",
  "SCI",
  "SCP",
  "SCOP",
  "SELARL",
  "SELAS",
  "SELASU",
  "GAEC",
  "GIE",
  "Association loi 1901",
  "Micro-entreprise",
  "Entreprise individuelle (EI)",
  "EIRL (legacy)"
] as const;

export type LegalForm = typeof LEGAL_FORMS[number];

