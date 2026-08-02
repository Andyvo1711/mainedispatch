export interface CategoryTheme {
  sectionBg: string;
  textColor: string;
  mutedColor: string;
  cardVariant: "vertical" | "horizontal" | "portrait" | "row" | "minimal";
  showFeaturedImage: boolean;
  accent: string;
}

const THEMES: Record<string, CategoryTheme> = {
  maine: {
    sectionBg: "bg-paper",
    textColor: "text-ink",
    mutedColor: "text-muted",
    cardVariant: "vertical",
    showFeaturedImage: true,
    accent: "text-signal-red",
  },
  politics: {
    sectionBg: "bg-paper",
    textColor: "text-ink",
    mutedColor: "text-muted",
    cardVariant: "minimal",
    showFeaturedImage: false,
    accent: "text-signal-red",
  },
  business: {
    sectionBg: "bg-paper",
    textColor: "text-ink",
    mutedColor: "text-muted",
    cardVariant: "horizontal",
    showFeaturedImage: true,
    accent: "text-pine",
  },
  technology: {
    sectionBg: "bg-paper",
    textColor: "text-ink",
    mutedColor: "text-muted",
    cardVariant: "vertical",
    showFeaturedImage: true,
    accent: "text-pine",
  },
  communities: {
    sectionBg: "bg-fog-light",
    textColor: "text-ink",
    mutedColor: "text-muted",
    cardVariant: "vertical",
    showFeaturedImage: true,
    accent: "text-signal-red",
  },
  coast: {
    sectionBg: "bg-atlantic-dark",
    textColor: "text-white",
    mutedColor: "text-fog/80",
    cardVariant: "horizontal",
    showFeaturedImage: true,
    accent: "text-dock-yellow",
  },
  environment: {
    sectionBg: "bg-deep-pine",
    textColor: "text-white",
    mutedColor: "text-fog/80",
    cardVariant: "horizontal",
    showFeaturedImage: true,
    accent: "text-signal-red",
  },
  "food-culture": {
    sectionBg: "bg-paper",
    textColor: "text-ink",
    mutedColor: "text-muted",
    cardVariant: "vertical",
    showFeaturedImage: true,
    accent: "text-pine",
  },
  culture: {
    sectionBg: "bg-ink",
    textColor: "text-white",
    mutedColor: "text-fog/70",
    cardVariant: "portrait",
    showFeaturedImage: true,
    accent: "text-dock-yellow",
  },
  travel: {
    sectionBg: "bg-salt",
    textColor: "text-ink",
    mutedColor: "text-muted",
    cardVariant: "horizontal",
    showFeaturedImage: true,
    accent: "text-signal-red",
  },
  "beauty-wellness": {
    sectionBg: "bg-paper",
    textColor: "text-ink",
    mutedColor: "text-muted",
    cardVariant: "portrait",
    showFeaturedImage: true,
    accent: "text-signal-red",
  },
  sports: {
    sectionBg: "bg-fog-light",
    textColor: "text-ink",
    mutedColor: "text-muted",
    cardVariant: "vertical",
    showFeaturedImage: true,
    accent: "text-signal-red",
  },
  opinion: {
    sectionBg: "bg-paper",
    textColor: "text-ink",
    mutedColor: "text-muted",
    cardVariant: "minimal",
    showFeaturedImage: false,
    accent: "text-signal-red",
  },
};

const DEFAULT_THEME: CategoryTheme = THEMES.maine;

export function getCategoryTheme(slug: string): CategoryTheme {
  return THEMES[slug] ?? DEFAULT_THEME;
}
