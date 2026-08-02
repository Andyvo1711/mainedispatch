import type { RegionDef } from "@/types/article";

export const REGIONS: RegionDef[] = [
  { slug: "southern-maine", name: "Southern Maine" },
  { slug: "greater-portland", name: "Greater Portland" },
  { slug: "kennebec-valley", name: "Kennebec Valley" },
  { slug: "midcoast", name: "Midcoast" },
  { slug: "downeast", name: "DownEast" },
  { slug: "acadia", name: "Acadia" },
  { slug: "maine-highlands", name: "Maine Highlands" },
  { slug: "lakes-and-mountains", name: "Lakes and Mountains" },
  { slug: "aroostook-county", name: "Aroostook County" },
  { slug: "rural-maine", name: "Rural Maine" },
  { slug: "statewide", name: "Statewide" },
];

export function normalizeRegionSlug(value: unknown): string | null {
  if (!value || typeof value !== "string") return null;
  return value.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export function getRegionBySlug(slug: string): RegionDef | undefined {
  return REGIONS.find((r) => r.slug === slug);
}

export function getRegionName(slug: string): string {
  return getRegionBySlug(slug)?.name ?? slug;
}
