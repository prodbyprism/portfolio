export interface SocialLink {
  platform: string
  url: string
  username?: string
}

export interface LinkItem {
  id: string
  title: string
  url: string
  description?: string
  icon?: string
  display: 'card' | 'compact' | 'featured' | 'square' | 'article'
  image?: string
  ogImage?: string
  ogTitle?: string
  ogDescription?: string
  tags?: string[]
  usp?: string[]
  pinned?: boolean
  badge?: string
}

export interface Category {
  id: string
  title: string
  icon?: string
  columns?: 1 | 2 | 3 | 4 | 5 | 6
  layout?: 'grid' | 'row'
  links: LinkItem[]
}

export interface Profile {
  name: string
  handle: string
  bio: string
  avatar: string
  location?: string
  status?: string
  socials: SocialLink[]
}

export interface SeoConfig {
  title?: string
  description?: string
  keywords?: string[]
  author?: string
  ogImage?: string
  twitterHandle?: string
  baseUrl?: string
}

export interface SiteConfig {
  profile: Profile
  categories: Category[]
  seo?: SeoConfig
  theme?: {
    accentColor?: string
    defaultMode?: 'light' | 'dark'
  }
}

export interface OgMetadata {
  title?: string
  description?: string
  image?: string
  siteName?: string
  url?: string
}
