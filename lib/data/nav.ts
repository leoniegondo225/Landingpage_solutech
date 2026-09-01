import type { Feature, NavLink } from "@/lib/types";

export const mainNavLinks: NavLink[] = [
  { label: "Cours", href: "#courses" },
  { label: "Formateurs", href: "#instructors" },
  { label: "Avis", href: "#testimonials" },
  { label: "Contact", href: "#footer" },
];

export const bottomNavLinks: NavLink[] = [
  { label: "Accueil", href: "#top" },
  { label: "Cours", href: "#courses" },
  { label: "Avis", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const features: Feature[] = [
  {
    icon: "trending-up",
    title: "Progressez à votre rythme",
    description:
      "Des parcours adaptés à vos objectifs et votre niveau pour un apprentissage sans stress.",
  },
  {
    icon: "award",
    title: "Certifiez vos compétences",
    description:
      "Obtenez des certifications reconnues et valorisantes pour booster votre carrière.",
  },
  {
    icon: "users",
    title: "Apprenez en communauté",
    description:
      "Échangez avec vos formateurs et vos pairs pour enrichir votre expérience pédagogique.",
  },
];

// Placeholder labels only — replace with real partner names/logos once
// Solutech's actual partnerships are confirmed. The original prototype used
// unrelated real company names (Microsoft, Duolingo...) as filler, which
// would misrepresent actual business relationships if shipped as-is.
export const partners: string[] = [
  "Partenaire Formation",
  "Réseau Alumni",
  "Certification Pro",
  "Incubateur Tech",
  "Cercle Entreprises",
];
