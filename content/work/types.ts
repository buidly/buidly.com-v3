export type MockType = "dashboard" | "bridge" | "mobile";

export type CaseImage = {
  /** Set when a real screenshot exists in public/assets/work/<slug>/ — flips the slot from stylized mock to real image. */
  src?: string;
  alt: string;
  aspect: "16/9" | "4/3" | "9/16";
  mockFallback: MockType;
};

export type CaseMetric = { value: string; label: string };
export type CaseSection = { heading: string; body: string; image?: CaseImage };
export type CaseQuote = { text: string; by: string; role: string };

export type CaseStudy = {
  slug: string;
  client: string;
  chain: string;
  accent: string;
  title: string;
  tagline: string;
  /** 1-2 sentence summary used on the /work index and in meta descriptions. */
  summary: string;
  sector: string[];
  stack: string[];
  timeline: string;
  metrics: [CaseMetric, CaseMetric, CaseMetric];
  heroImage: CaseImage;
  sections: CaseSection[];
  quote: CaseQuote;
  /** Slug of the next project (circular chain across all studies). */
  next: string;
};
