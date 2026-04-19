import type { Category } from '@/types/config'
import { getIcon } from '@/lib/icons'
import { FeaturedCard } from './featured-card'
import { LinkCard } from './link-card'
import { CompactLink } from './compact-link'
import { SquareCard } from './square-card'
import { ArticleCard } from './article-card'

interface CategorySectionProps {
  category: Category
}

const columnClasses: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
  6: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
}

function renderLink(link: Category['links'][number]) {
  switch (link.display) {
    case 'featured':
      return <FeaturedCard key={link.id} link={link} />
    case 'card':
      return <LinkCard key={link.id} link={link} />
    case 'compact':
      return <CompactLink key={link.id} link={link} />
    case 'square':
      return <SquareCard key={link.id} link={link} />
    case 'article':
      return <ArticleCard key={link.id} link={link} />
    default:
      return <LinkCard key={link.id} link={link} />
  }
}

export function CategorySection({ category }: CategorySectionProps) {
  const Icon = getIcon(category.icon)
  const isRow = category.layout === 'row'
  const cols = category.columns ?? 3
  const gridClass = columnClasses[cols] ?? columnClasses[3]

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5 px-0.5">
        <Icon className="size-4 text-primary" />
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
          {category.title}
        </h2>
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground/60 font-mono">
          {category.links.length}
        </span>
      </div>

      {isRow ? (
        <div
          className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
        >
          {category.links.map((link) => (
            <div key={link.id} className="sm:flex-1 sm:basis-0 sm:min-w-[120px]">
              {renderLink(link)}
            </div>
          ))}
        </div>
      ) : (
        <div className={`grid ${gridClass} gap-2.5`}>
          {category.links.map((link) => renderLink(link))}
        </div>
      )}
    </section>
  )
}
