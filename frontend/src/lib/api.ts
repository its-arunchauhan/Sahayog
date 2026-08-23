import {
  CitizenFeedbackSubmission,
  HotspotCluster,
  RecommendedProject,
} from "./types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export async function submitCitizenReport(
  data: CitizenFeedbackSubmission,
): Promise<{ success: boolean; id: string }> {
  const formData = new FormData();
  formData.append("country", data.country);
  formData.append("location", data.location);
  if (data.text) formData.append("text", data.text);
  if (data.categoryHint) formData.append("category_hint", data.categoryHint);
  if (data.audioBlob)
    formData.append("audio", data.audioBlob, "citizen_voice.webm");
  if (data.imageFile) formData.append("image", data.imageFile);

  const res = await fetch(`${API_BASE}/feedback/submit`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Failed to submit citizen feedback");
  }
  return res.json();
}

export async function fetchHotspots(
  country?: string,
): Promise<HotspotCluster[]> {
  const url = country
    ? `${API_BASE}/analytics/hotspots?country=${country}`
    : `${API_BASE}/analytics/hotspots`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch hotspots");
  return res.json();
}

export async function fetchRecommendations(): Promise<RecommendedProject[]> {
  const res = await fetch(`${API_BASE}/recommendations/generate`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch recommendations");
  return res.json();
}
