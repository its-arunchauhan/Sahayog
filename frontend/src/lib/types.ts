export type BRICSCountry = "IN" | "BR" | "RU" | "CN" | "ZA";

export type Category =
  | "WATER_SANITATION"
  | "TRANSPORTATION"
  | "HEALTHCARE"
  | "ENERGY"
  | "EDUCATION"
  | "TELECOM";

export interface CitizenFeedbackSubmission {
  country: BRICSCountry;
  text?: string;
  categoryHint?: string;
  location: string;
  audioBlob?: Blob;
  imageFile?: File;
}

export interface HotspotCluster {
  id: string;
  title: string;
  country: BRICSCountry;
  region: string;
  category: Category;
  complaintCount: number;
  urgencyScore: number; // 0 - 100
  coordinates: { lat: number; lng: number };
  vulnerabilityIndex: number;
  demographicContext: string;
}

export interface RecommendedProject {
  id: string;
  title: string;
  country: BRICSCountry;
  region: string;
  category: Category;
  priorityScore: number;
  estimatedBudgetUSD: string;
  beneficiariesCount: string;
  sdgGoals: string[];
  aiExecutiveSummary: string;
  urgencyLevel: "CRITICAL" | "HIGH" | "MEDIUM";
}
