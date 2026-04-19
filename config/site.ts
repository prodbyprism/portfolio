import type { SiteConfig } from '@/types/config'

export const siteConfig: SiteConfig = {
  seo: {
    title: 'PRISM | Electronic Music Producer',
    description: 'Edward Olausson, known as PRISM is an electronic music producer based in Sweden. Stream music on Spotify, Apple Music, and more.',
    keywords: ['PRISM', 'electronic music', 'music producer', 'Sweden', 'EDM', 'prodbyprism'],
    author: 'PRISM',
    ogImage: '/og-image.jpg',
    twitterHandle: '@prodbyprismm',
    baseUrl: 'https://linktr.ee/prodbyprism',
  },
  theme: {
    defaultMode: 'dark',
  },
  profile: {
    name: 'PRISM',
    handle: '@prodbyprism',
    bio: 'Edward Olausson, known as PRISM is an electronic music producer based in Sweden.',
    avatar: 'https://ugc.production.linktr.ee/a09d3de6-30ac-4e21-a031-fd1d67133dfd_4b7c63aac45fcabea2dd64295631e6d8-tplv-tiktokx-cropcenter-1080-1080.jpeg?io=true&size=avatar',
    location: 'Sweden',
    status: 'Making music',
    socials: [
      { platform: 'twitter', url: 'https://x.com/prodbyprismm', username: 'prodbyprismm' },
      { platform: 'youtube', url: 'https://www.youtube.com/@prodbyprism', username: 'prodbyprism' },
      { platform: 'instagram', url: 'https://www.instagram.com/prodbyprismm', username: 'prodbyprismm' },
    ],
  },
  categories: [
    {
      id: 'music-platforms',
      title: 'Stream My Music',
      icon: 'music',
      layout: 'row',
      links: [
        {
          id: 'spotify',
          title: 'Spotify',
          url: 'https://open.spotify.com/artist/5ZBYEBt7rc237VuDX4Ff5H',
          display: 'card',
          icon: 'music',
          usp: ['Stream Now'],
        },
        {
          id: 'apple-music',
          title: 'Apple Music',
          url: 'https://music.apple.com/us/artist/prism/1781430318',
          display: 'card',
          icon: 'music',
          usp: ['Listen Now'],
        },
        {
          id: 'bandcamp',
          title: 'Bandcamp',
          url: 'https://prodbyprism.bandcamp.com/',
          display: 'card',
          icon: 'music',
          usp: ['Support Direct'],
        },
      ],
    },
    {
      id: 'video',
      title: 'Watch',
      icon: 'video',
      layout: 'row',
      links: [
        {
          id: 'youtube',
          title: 'YouTube',
          url: 'https://www.youtube.com/@prodbyprism',
          display: 'card',
          icon: 'video',
          usp: ['Social Media'],
        },
        {
          id: 'tiktok',
          title: 'TikTok',
          url: 'https://tiktok.com/@prodbyprism',
          display: 'card',
          icon: 'video',
          usp: ['Social Media'],
        },
      ],
    },
    {
      id: 'social',
      title: 'Connect',
      icon: 'users',
      layout: 'row',
      links: [
        {
          id: 'instagram',
          title: 'Instagram',
          url: 'https://www.instagram.com/prodbyprismm',
          display: 'card',
          icon: 'instagram',
          usp: ['Social Media'],
        },
        {
          id: 'twitter',
          title: 'Twitter / X',
          url: 'https://x.com/prodbyprismm',
          display: 'card',
          icon: 'twitter',
          usp: ['Social Media'],
        },
      ],
    },
  ],
}
