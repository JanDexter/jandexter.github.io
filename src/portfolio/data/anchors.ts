import { articles } from "./articles";
import { BUILDER_CENTER_ANCHOR_ID } from "./builder-center-promo";

export type AnchorGroup = "Featured" | "Sections" | "Articles" | "Subsections";

export interface PortfolioAnchor {
  id: string;
  label: string;
  group: AnchorGroup;
  description?: string;
  keywords: string[];
  aliases?: string[];
}

const baseAnchors: PortfolioAnchor[] = [
  {
    id: BUILDER_CENTER_ANCHOR_ID,
    label: "Free AWS Skill Builder Premium (US$579 Student Rewards)",
    group: "Featured",
    description:
      "1 full year of AWS Skill Builder Premium + guided cloud & AI labs via AWS Builder Center.",
    keywords: [
      "free skill builder premium",
      "aws skill builder premium",
      "aws builder center",
      "student rewards",
      "579",
      "cloud",
      "ai",
      "labs",
      "sheerid",
      "student",
      "free",
      "invite",
    ],
    aliases: [
      "skill-builder-premium",
      "free-aws-skill-builder-premium",
      "aws-builder-center",
      "builder-center",
      "aws-student-rewards",
      "student-rewards",
      "skill-builder",
    ],
  },
  {
    id: "hero",
    label: "Home",
    group: "Sections",
    description: "Jan Dexter Diaz — Cloud & Backend Engineer overview",
    keywords: ["home", "top", "intro", "jd", "jan dexter"],
    aliases: ["home", "top"],
  },
  {
    id: "about",
    label: "About",
    group: "Sections",
    description: "Bio, community leadership, and tech stack ticker",
    keywords: ["about", "bio", "davao", "aws student builder group", "stack"],
    aliases: ["bio"],
  },
  {
    id: "experience",
    label: "Experience",
    group: "Sections",
    description: "Professional, volunteer engineering, and affiliations",
    keywords: ["experience", "work", "career", "eulap", "freelance", "sysdev"],
    aliases: ["work", "career"],
  },
  {
    id: "insights",
    label: "Talks & Insights",
    group: "Sections",
    description: "Speaking engagements at AWS Community Day, PyCon Davao, and more",
    keywords: ["insights", "talks", "speaking", "workshops", "kiro", "pycon"],
    aliases: ["talks", "speaking"],
  },
  {
    id: "articles",
    label: "Articles & AWS Builder Center",
    group: "Sections",
    description: "Free AWS Skill Builder Premium promo & technical writing",
    keywords: [
      "article",
      "articles",
      "writing",
      "blog",
      "posts",
      "aws builder center",
      "free skill builder premium",
    ],
    aliases: ["article", "writing", "blog", "posts"],
  },
  {
    id: "projects",
    label: "Projects",
    group: "Sections",
    description: "Selected production client work, open source, and AI apps",
    keywords: ["projects", "portfolio", "apps", "github", "client work"],
    aliases: ["portfolio"],
  },
  {
    id: "skills",
    label: "Skills",
    group: "Sections",
    description: "Cloud, DevOps, languages, databases, AI workflows, and design",
    keywords: ["skills", "tech stack", "aws cdk", "lambda", "typescript", "terraform"],
    aliases: ["tech-stack", "stack"],
  },
  {
    id: "education",
    label: "Education & Certifications",
    group: "Sections",
    description: "Ateneo de Davao, PSHS, and AWS Certified Cloud Practitioner",
    keywords: ["education", "school", "degree", "addu", "pshs"],
    aliases: ["school", "degree"],
  },
  {
    id: "contact",
    label: "Contact",
    group: "Sections",
    description: "Get in touch for projects, collaborations, or speaking",
    keywords: ["contact", "hire", "connect", "email", "message"],
    aliases: ["hire", "connect"],
  },
  {
    id: "certifications",
    label: "Certifications (AWS Certified)",
    group: "Subsections",
    description: "AWS Certified Cloud Practitioner (CLF-C02)",
    keywords: ["certifications", "certs", "aws certified", "clf-c02", "verification"],
    aliases: ["certs", "aws-certified", "clf-c02"],
  },
  {
    id: "professional-experience",
    label: "Professional Experience",
    group: "Subsections",
    description: "Eulap, freelance software engineering, and data analysis",
    keywords: ["professional", "eulap", "freelance", "backend", "saas"],
  },
  {
    id: "volunteer-engineering",
    label: "Volunteer Engineering",
    group: "Subsections",
    description: "AWS Learning Club, AWS Student Builder Group, QCSP, SYSDEV",
    keywords: ["volunteer", "aws learning club", "sbg", "qcsp", "sysdev"],
  },
  {
    id: "affiliations",
    label: "Affiliations",
    group: "Subsections",
    description: "AWS Student Builder Group, AWS Student Community Day, WebDavao",
    keywords: ["affiliations", "community", "webdavao", "organizer"],
  },
];

const articleAnchors: PortfolioAnchor[] = articles.map((article) => ({
  id: article.id,
  label: article.title,
  group: "Articles",
  description: `${article.displayDate} · ${article.platform}`,
  keywords: [
    "article",
    article.title.toLowerCase(),
    article.platform.toLowerCase(),
    article.displayDate.toLowerCase(),
    ...article.summary.toLowerCase().split(/\W+/).filter(Boolean),
  ],
}));

export const portfolioAnchors: PortfolioAnchor[] = [
  ...baseAnchors,
  ...articleAnchors,
];

function slugifyHash(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Resolves a raw URL hash or search term (e.g. "#article", "skill-builder-premium")
 * to its canonical DOM element id in `portfolioAnchors`.
 */
export function resolveAnchorId(rawHash: string): string | null {
  let decoded = rawHash;
  try {
    decoded = decodeURIComponent(rawHash);
  } catch {
    decoded = rawHash;
  }

  const cleaned = decoded.replace(/^#+/, "").trim().toLowerCase();
  if (!cleaned) return null;

  for (const anchor of portfolioAnchors) {
    if (anchor.id.toLowerCase() === cleaned) return anchor.id;
  }
  for (const anchor of portfolioAnchors) {
    if (anchor.aliases?.some((alias) => alias.toLowerCase() === cleaned)) {
      return anchor.id;
    }
  }

  const slugged = slugifyHash(cleaned);
  if (slugged) {
    for (const anchor of portfolioAnchors) {
      if (anchor.id.toLowerCase() === slugged) return anchor.id;
    }
    for (const anchor of portfolioAnchors) {
      if (anchor.aliases?.some((alias) => alias.toLowerCase() === slugged)) {
        return anchor.id;
      }
    }
  }

  return cleaned;
}
