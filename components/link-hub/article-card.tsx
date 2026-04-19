import { Badge } from '@/components/ui/badge'
import type { LinkItem } from '@/types/config'
import { ArrowRight } from 'lucide-react'

interface ArticleCardProps {
  link: LinkItem
}

export function ArticleCard({ link }: ArticleCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 rounded-xl border border-border bg-card text-card-foreground p-3 sm:p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5"
    >
      <div className="w-1 self-stretch shrink-0 rounded-full bg-primary/60 group-hover:bg-primary transition-colors" />

      <div className="flex flex-col gap-0.5 min-w-0 flex-1">
        <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors text-balance leading-snug">
          {link.title}
        </h3>
        {link.usp && link.usp.length > 0 && (
          <p className="text-xs text-primary/80 leading-relaxed">
            {link.usp.join(', ')}
          </p>
        )}
        {link.description && (
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-1 mt-0.5">
            {link.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {link.tags && link.tags.length > 0 && (
          <span className="hidden sm:flex items-center gap-1">
            {link.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0">
                {tag}
              </Badge>
            ))}
          </span>
        )}
        <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground group-hover:text-primary transition-colors hidden sm:inline">
          Read
        </span>
        <ArrowRight className="size-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
      </div>
    </a>
  )
}
