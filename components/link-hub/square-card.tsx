import { Badge } from '@/components/ui/badge'
import type { LinkItem } from '@/types/config'

interface SquareCardProps {
  link: LinkItem
}

export function SquareCard({ link }: SquareCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group bento-card flex flex-col items-center justify-center gap-1.5 px-3 py-2.5"
    >
      <span className="text-sm font-semibold text-foreground text-center group-hover:text-primary transition-colors text-balance leading-tight">
        {link.title}
      </span>
      {link.tags && link.tags.length > 0 && (
        <span className="flex items-center gap-1">
          {link.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0">
              {tag}
            </Badge>
          ))}
        </span>
      )}
    </a>
  )
}
