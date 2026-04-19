import { Badge } from '@/components/ui/badge'
import type { LinkItem } from '@/types/config'

interface CompactLinkProps {
  link: LinkItem
}

export function CompactLink({ link }: CompactLinkProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group bento-card flex items-center gap-2 p-2.5 sm:p-3"
    >
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm text-foreground group-hover:text-primary transition-colors truncate">
          {link.title}
        </h3>
        {link.usp && link.usp.length > 0 && (
          <p className="text-xs text-primary/80 leading-relaxed">
            {link.usp.join(', ')}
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
        {link.badge && (
          <Badge variant="outline" className="text-[10px] px-1.5 py-0 border-primary/40 text-primary">
            {link.badge}
          </Badge>
        )}
      </div>
    </a>
  )
}
