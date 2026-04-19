import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import type { Profile } from '@/types/config'
import { getIcon } from '@/lib/icons'
import { Mail, MapPin } from 'lucide-react'

interface ProfileHeaderProps {
  profile: Profile
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="bento-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 p-4 sm:p-5">
      {/* Left side: Avatar + Info + Socials */}
      <div className="flex flex-col gap-2.5 sm:flex-1 sm:min-w-0">
        {/* Avatar + Name + Bio */}
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 blur-sm" />
            <Avatar className="relative size-11 sm:size-12 border-2 border-primary/20">
              <AvatarImage src={profile.avatar} alt={profile.name} />
              <AvatarFallback className="bg-secondary text-secondary-foreground text-sm font-semibold">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
              {profile.name}
            </h1>
            <p className="text-xs leading-relaxed text-muted-foreground text-pretty">
              {profile.bio}
            </p>
          </div>
        </div>

        {/* Badges - visible on mobile only, desktop ones are on the right */}
        <div className="flex items-center justify-center gap-2 sm:hidden">
          {profile.location && (
            <Badge variant="secondary" className="gap-1 text-[10px] px-1.5 py-0">
              <MapPin className="size-2.5" />
              {profile.location}
            </Badge>
          )}
          {profile.status && (
            <Badge variant="outline" className="gap-1 text-[10px] px-1.5 py-0">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {profile.status}
            </Badge>
          )}
        </div>

        {/* Social icons */}
        <nav className="flex items-center justify-center sm:justify-start gap-0.5" aria-label="Social links">
          {profile.socials.map((social) => {
            const Icon = getIcon(social.platform)
            return (
              <Tooltip key={social.platform}>
                <TooltipTrigger asChild>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-md p-1.5 text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary"
                    aria-label={social.platform}
                  >
                    <Icon className="size-4" />
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="capitalize">{social.platform}</p>
                </TooltipContent>
              </Tooltip>
            )
          })}
        </nav>
      </div>

      {/* Right side (desktop): Badges + CTA */}
      <div className="flex flex-col items-end gap-2.5 shrink-0 max-sm:w-full">
        <div className="hidden sm:flex items-center gap-2">
          {profile.location && (
            <Badge variant="secondary" className="gap-1 text-[10px] px-1.5 py-0">
              <MapPin className="size-2.5" />
              {profile.location}
            </Badge>
          )}
          {profile.status && (
            <Badge variant="outline" className="gap-1 text-[10px] px-1.5 py-0">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {profile.status}
            </Badge>
          )}
        </div>
        <div className="flex flex-col items-center sm:items-end gap-1.5">
          <Button asChild size="sm" variant="secondary" className="gap-1.5 h-9 text-xs px-3">
            <a href="mailto:prism@prodbyprism.com">
              <Mail className="size-3.5" />
              prism@prodbyprism.com
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
