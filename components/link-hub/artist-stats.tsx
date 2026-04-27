import { Card, CardContent } from '@/components/ui/card'
import { BarChart3, ExternalLink } from 'lucide-react'

export function ArtistStats() {
  return (
    <a
      href="https://songstats.com/artist/lsxq806y/prism"
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
    >
      <Card className="bg-card/50 border-border/50 transition-all duration-200 hover:border-primary/50 hover:bg-card/80">
        <CardContent className="p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <BarChart3 className="size-5 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">View Artist Stats</span>
              <span className="text-xs text-muted-foreground">Songstats</span>
            </div>
          </div>
          <ExternalLink className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </CardContent>
      </Card>
    </a>
  )
}
