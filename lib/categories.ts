import type { CategoryDef } from "@/types/article";

export const CATEGORIES: CategoryDef[] = [
  { slug: "maine", name: "Maine", subtitle: "Statewide news and reporting from every corner of Maine." },
  { slug: "politics", name: "State & Policy", subtitle: "Government, public institutions and decisions affecting Maine communities." },
  { slug: "business", name: "Working Maine", subtitle: "The industries, workers and businesses sustaining the state." },
  { slug: "technology", name: "Technology", subtitle: "Innovation, broadband and the digital economy across Maine." },
  { slug: "communities", name: "Communities", subtitle: "Local institutions, families and everyday life across Maine." },
  { slug: "coast", name: "The Coast", subtitle: "Working harbors, island communities and a changing Atlantic." },
  { slug: "environment", name: "Environment", subtitle: "Land, wildlife, climate and natural resources across Maine." },
  { slug: "food-culture", name: "Maine Table", subtitle: "Food, craft and culture from coast to county." },
  { slug: "culture", name: "Night Shift", subtitle: "The people, places and institutions keeping Maine active after dark." },
  { slug: "travel", name: "Travel", subtitle: "Roads, islands, parks and places worth understanding." },
  { slug: "beauty-wellness", name: "Beauty & Wellness", subtitle: "Care, standards and local service across Maine." },
  { slug: "sports", name: "Sports", subtitle: "High school, college and community athletics across the state." },
  { slug: "opinion", name: "Opinion & Analysis", subtitle: "Commentary, essays and long-form analysis from Maine voices." },
];

export function getCategoryBySlug(slug: string): CategoryDef | undefined {
  return CATEGORIES.find((c) => c.slug === normalizeCategorySlug(slug));
}

export function normalizeCategorySlug(value: unknown): string {
  if (!value || typeof value !== "string") return "maine";
  return value.trim().toLowerCase().replace(/\s+/g, "-");
}

export function getCategoryName(slug: string): string {
  return getCategoryBySlug(slug)?.name ?? slug;
}
