import { siteConfig } from '@/config/site'
import { ProfileHeader } from '@/components/link-hub/profile-header'
import { CategorySection } from '@/components/link-hub/category-section'
import { ArtistStats } from '@/components/link-hub/artist-stats'
import { Footer } from '@/components/link-hub/footer'
import { ThemeToggle } from '@/components/link-hub/theme-toggle'


const seo = siteConfig.seo ?? {}
const baseUrl = seo.baseUrl || process.env.NEXT_PUBLIC_BASE_URL || 'https://links.example.com'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.profile.name,
  url: baseUrl,
  description: seo.description || siteConfig.profile.bio,
  jobTitle: 'Nocode Developer & Automation Expert',
  sameAs: siteConfig.profile.socials.map((s) => s.url).filter((u) => !u.startsWith('mailto:')),
}

export default function Home() {
  return (
    <div className="relative min-h-svh">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,var(--primary),transparent)] opacity-[0.04]" />
      </div>

      <div className="fixed bottom-4 left-4 z-50">
        <ThemeToggle />
      </div>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="flex flex-col gap-8 sm:gap-10">
          <ProfileHeader profile={siteConfig.profile} />

          <div className="flex flex-col gap-8 sm:gap-10">
            {siteConfig.categories.map((category) => (
              <CategorySection key={category.id} category={category} />
            ))}
          </div>

          <ArtistStats />

          <Footer />
        </div>
      </main>
    </div>
  )
}
