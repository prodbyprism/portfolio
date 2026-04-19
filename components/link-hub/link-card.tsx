import { Badge } from '@/components/ui/badge'
import type { LinkItem } from '@/types/config'

interface LinkCardProps {
  link: LinkItem
}

export function LinkCard({ link }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group bento-card flex flex-col gap-1.5 p-3 sm:p-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors truncate min-w-0">
          {link.title}
        </h3>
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
      </div>

      {link.usp && link.usp.length > 0 && (
        <p className="text-xs text-primary/80 leading-relaxed">
          {link.usp.join(', ')}
        </p>
      )}
    </a>
  )
}
