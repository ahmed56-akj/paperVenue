export type Kind = "Journal" | "Conference" | "Preprint" | "Repository" | "Publisher";
export type Preference = "Free" | "Paid" | "Both";
export type CostType = "free" | "paid" | "conditional" | "unknown";
export type Degree = "Bachelor's" | "Master's" | "MPhil" | "PhD" | "Postdoctoral" | "Independent Researcher" | "Other";

export type Publication = {
  id: string;
  name: string;
  type: Kind;
  description: string;
  fields: string[];
  matchTerms: string[];
  costType: CostType;
  apc: number | null;
  costDescription: string;
  currency: "USD" | null;
  peerReview: "Yes" | "No" | "Not confirmed";
  openAccess: "Yes" | "No" | "Optional" | "Not confirmed";
  indexing: string[];
  officialUrl: string;
  submissionUrl: string | null;
  feeSource: string;
  scopeSource: string;
  lastVerified: string;
  reviewNote?: string;
};

export type Query = {
  department: string;
  topic: string;
  preference: Preference;
  degree: Degree;
};

export type Match = Publication & { score: number; reasons: string[] };
export type SearchResult = { areas: string[]; degree: Degree; results: Match[] };

const verifiedOn = "2026-12-22";

export const publications: Publication[] = [
  {
    id: "zenodo",
    name: "Zenodo",
    type: "Repository",
    description: "A multidisciplinary repository for sharing research papers, datasets, software and other research outputs. A Zenodo record is a repository deposit, not a peer-reviewed journal article.",
    fields: ["All research fields", "Multidisciplinary", "Research outputs"],
    matchTerms: ["computer science", "artificial intelligence", "machine learning", "human-computer interaction", "accessibility", "assistive technology", "engineering", "information technology", "medicine", "business", "education"],
    costType: "conditional",
    apc: 0,
    costDescription: "Zenodo may allow free uploads if you do not have access to an organised data centre. Check Zenodo's Terms to see if you qualify.",
    currency: null,
    peerReview: "No",
    openAccess: "Yes",
    indexing: [],
    officialUrl: "https://zenodo.org/",
    submissionUrl: "https://help.zenodo.org/docs/get-started/quickstart/",
    feeSource: "https://about.zenodo.org/terms/",
    scopeSource: "https://about.zenodo.org/",
    lastVerified: verifiedOn,
  },
  {
    id: "arxiv",
    name: "arXiv",
    type: "Preprint",
    description: "An open repository for scholarly preprints. arXiv moderation is not journal peer review; papers are not formally published by arXiv.",
    fields: ["Computer science", "Artificial intelligence", "Mathematics", "Physics"],
    matchTerms: ["computer science", "artificial intelligence", "machine learning", "data science", "engineering"],
    costType: "free",
    apc: 0,
    costDescription: "Author submission is free. arXiv is a preprint repository, not a journal.",
    currency: "USD",
    peerReview: "No",
    openAccess: "Yes",
    indexing: [],
    officialUrl: "https://arxiv.org/",
    submissionUrl: "https://info.arxiv.org/help/submit/index.html",
    feeSource: "https://info.arxiv.org/help/submit/index.html",
    scopeSource: "https://arxiv.org/category_taxonomy",
    lastVerified: verifiedOn,
  },
  {
    id: "jmlr",
    name: "Journal of Machine Learning Research (JMLR)",
    type: "Journal",
    description: "A peer-reviewed journal for theoretical and methodological machine-learning research. Its author guidance says it does not publish applications of machine learning to other domains.",
    fields: ["Machine learning", "Computer science", "Artificial intelligence"],
    matchTerms: ["machine learning"],
    costType: "free",
    apc: 0,
    costDescription: "No publication fees; papers are freely available to readers.",
    currency: "USD",
    peerReview: "Yes",
    openAccess: "Yes",
    indexing: [],
    officialUrl: "https://www.jmlr.org/",
    submissionUrl: "https://www.jmlr.org/author-info.html",
    feeSource: "https://www.jmlr.org/author-info.html",
    scopeSource: "https://www.jmlr.org/author-info.html#Scope",
    lastVerified: verifiedOn,
    reviewNote: "JMLR excludes machine-learning applications to other domains. Check its scope carefully; an AI-enabled accessibility application may not be suitable.",
  },
  {
    id: "techrxiv",
    name: "TechRxiv",
    type: "Preprint",
    description: "An IEEE preprint repository for unpublished engineering, computer science and related technology research. Deposited preprints are shared before formal peer review; TechRxiv is not the peer-reviewing journal.",
    fields: ["Electrical engineering", "Computer science", "Related technology"],
    matchTerms: ["computer science", "artificial intelligence", "machine learning", "human-computer interaction", "accessibility", "assistive technology", "engineering", "information technology"],
    costType: "free",
    apc: 0,
    costDescription: "IEEE describes TechRxiv as a free service. The available official statement is from 2020; recheck current terms before depositing.",
    currency: null,
    peerReview: "No",
    openAccess: "Yes",
    indexing: [],
    officialUrl: "https://www.techrxiv.org/",
    submissionUrl: "https://www.techrxiv.org/",
    feeSource: "https://innovate.ieee.org/techrxiv_blog/",
    scopeSource: "https://innovate.ieee.org/techrxiv_blog/",
    lastVerified: verifiedOn,
  },
  {
    id: "ieee-access",
    name: "IEEE Access",
    type: "Journal",
    description: "A multidisciplinary gold open-access journal covering IEEE fields of interest, including engineering and computer science. Acceptance is subject to editorial peer review.",
    fields: ["Computer science", "Engineering", "Multidisciplinary technology"],
    matchTerms: ["computer science", "artificial intelligence", "machine learning", "human-computer interaction", "accessibility", "assistive technology", "engineering", "information technology"],
    costType: "paid",
    apc: 2160,
    costDescription: "$2,160 per article, plus applicable local taxes. Discounts may apply under the publisher's terms.",
    currency: "USD",
    peerReview: "Yes",
    openAccess: "Yes",
    indexing: [],
    officialUrl: "https://ieeeaccess.ieee.org/",
    submissionUrl: "https://ieeeaccess.ieee.org/authors/submission-guidelines/",
    feeSource: "https://ieeeaccess.ieee.org/about/article-processing-charges/",
    scopeSource: "https://ieeeaccess.ieee.org/about/",
    lastVerified: verifiedOn,
  },
];

const areaRules: [string, RegExp][] = [
  ["Artificial Intelligence", /\bai\b|artificial intelligence|machine learning|deep learning|neural network|large language model/i],
  ["Machine Learning", /machine learning|deep learning|neural network|reinforcement learning|classification model/i],
  ["Human-Computer Interaction", /human.?computer interaction|\bhci\b|interface|usability|user experience|hands.?free/i],
  ["Accessibility", /accessib|paraly[sz]|disabilit|visual impairment|assistive|inclusive technolog/i],
  ["Assistive Technology", /assistive|paraly[sz]|hands.?free|accessibility|adaptive device/i],
  ["Computer Science", /computer science|information technology|\bit\b|software|computing|programming/i],
  ["Engineering", /engineering|electrical|mechanical|civil|robotics|embedded system/i],
  ["Medicine", /medicine|medical|health|clinical|patient|biomedical/i],
  ["Business", /business|management|finance|marketing|economics/i],
  ["Education", /education|teaching|learning|curriculum|student/i],
];

function inferAreas(text: string): string[] {
  return areaRules.flatMap(([area, pattern]) => pattern.test(text) ? [area] : []);
}

export function search(query: Query): SearchResult {
  const profile = `${query.department} ${query.topic}`;
  const areas = inferAreas(profile);
  const normalized = profile.toLowerCase();

  const results = publications.flatMap((publication) => {
    const matchedAreas = areas.filter((area) =>
      publication.matchTerms.some((term) => term.toLowerCase() === area.toLowerCase()),
    );
    const directTerms = publication.matchTerms.filter((term) =>
      term.length > 3 && normalized.includes(term.toLowerCase()),
    );
    const matched = Array.from(new Set([...matchedAreas, ...directTerms]));
    if (matched.length === 0) return [];
    if (query.preference === "Free" && publication.costType === "paid") return [];
    if (query.preference === "Paid" && publication.costType === "free") return [];

    const reasons = matched.slice(0, 4).map((term) => `Related research area: ${term}`);
    const preferenceReason = publication.costType === "conditional"
      ? "Free deposit may be available if you meet the repository's eligibility condition"
      : publication.costType === "unknown"
      ? "Relevant option included; its current fee is not confirmed"
      : query.preference === "Both"
      ? "Included because you asked to see free and paid options"
      : publication.costType === "free"
        ? "Matches the free publication preference"
        : publication.costType === "paid"
          ? "Matches the paid publication preference; listed fee is shown below"
          : "Publication cost is not confirmed";
    reasons.push(preferenceReason);
    reasons.push(`Search context: ${query.degree}; venue-specific eligibility is not confirmed`);

    const score = areas.length
      ? Math.round((matchedAreas.length / areas.length) * 100)
      : 100;
    return [{ ...publication, score, reasons }];
  }).sort((a, b) => b.score - a.score);

  return { areas, degree: query.degree, results };
}
