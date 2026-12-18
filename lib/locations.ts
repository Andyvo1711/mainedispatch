import type { LocationDef } from "@/types/article";

export const LOCATIONS: LocationDef[] = [
  { slug: "portland", name: "Portland", region: "Greater Portland" },
  { slug: "south-portland", name: "South Portland", region: "Greater Portland" },
  { slug: "biddeford", name: "Biddeford", region: "Southern Maine" },
  { slug: "kennebunk", name: "Kennebunk", region: "Southern Maine" },
  { slug: "augusta", name: "Augusta", region: "Kennebec Valley" },
  { slug: "waterville", name: "Waterville", region: "Kennebec Valley" },
  { slug: "lewiston", name: "Lewiston", region: "Kennebec Valley" },
  { slug: "auburn", name: "Auburn", region: "Kennebec Valley" },
  { slug: "lewiston-auburn", name: "Lewiston–Auburn", region: "Kennebec Valley" },
  { slug: "bangor", name: "Bangor", region: "Maine Highlands" },
  { slug: "brunswick", name: "Brunswick", region: "Midcoast" },
  { slug: "bath", name: "Bath", region: "Midcoast" },
  { slug: "rockland", name: "Rockland", region: "Midcoast" },
  { slug: "camden", name: "Camden", region: "Midcoast" },
  { slug: "ellsworth", name: "Ellsworth", region: "DownEast" },
  { slug: "bar-harbor", name: "Bar Harbor", region: "Acadia" },
  { slug: "machias", name: "Machias", region: "DownEast" },
  { slug: "greenville", name: "Greenville", region: "Maine Highlands" },
  { slug: "millinocket", name: "Millinocket", region: "Maine Highlands" },
  { slug: "presque-isle", name: "Presque Isle", region: "Aroostook County" },
  { slug: "caribou", name: "Caribou", region: "Aroostook County" },
  { slug: "houlton", name: "Houlton", region: "Aroostook County" },
  { slug: "belfast", name: "Belfast", region: "Midcoast" },
  { slug: "lubec", name: "Lubec", region: "DownEast" },
  { slug: "madawaska", name: "Madawaska", region: "Aroostook County" },
  { slug: "fort-kent", name: "Fort Kent", region: "Aroostook County" },
  { slug: "southern-maine", name: "Southern Maine", region: "Southern Maine" },
  { slug: "greater-portland", name: "Greater Portland", region: "Greater Portland" },
  { slug: "kennebec-valley", name: "Kennebec Valley", region: "Kennebec Valley" },
  { slug: "midcoast", name: "Midcoast", region: "Midcoast" },
  { slug: "downeast", name: "DownEast", region: "DownEast" },
  { slug: "acadia", name: "Acadia", region: "Acadia" },
  { slug: "maine-highlands", name: "Maine Highlands", region: "Maine Highlands" },
  { slug: "lakes-and-mountains", name: "Lakes and Mountains", region: "Lakes and Mountains" },
  { slug: "aroostook-county", name: "Aroostook County", region: "Aroostook County" },
  { slug: "rural-maine", name: "Rural Maine", region: "Rural Maine" },
];

export function normalizeLocationSlug(value: unknown): string | null {
  if (!value || typeof value !== "string") return null;
  return value.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export function getLocationBySlug(slug: string): LocationDef | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}

export function getLocationName(slug: string): string {
  return getLocationBySlug(slug)?.name ?? slug;
}
