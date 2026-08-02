export interface ArticleFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole?: string;
  category: string;
  location?: string;
  region?: string;
  image?: string;
  imageCaption?: string;
  featured?: boolean;
  breaking?: boolean;
  tags?: string[];
}

export interface Article extends ArticleFrontmatter {
  content: string;
  readingTime: number;
}

export interface ArticleSummary extends ArticleFrontmatter {
  readingTime: number;
}

export interface CategoryDef {
  slug: string;
  name: string;
  subtitle: string;
}

export interface LocationDef {
  slug: string;
  name: string;
  region: string;
}

export interface RegionDef {
  slug: string;
  name: string;
}

export interface PaginatedResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  hasNext: boolean;
  hasPrev: boolean;
}
