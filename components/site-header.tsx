import { Sparkles } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { BRAND_NAME, whatsappLink } from '@/lib/brand'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#por-que', label: 'Por qué elegirnos' },
  { href: '#proceso', label: 'Cómo trabajamos' },
  { href: '#trabajos', label: 'Trabajos' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <a href="#inicio" className="font-display flex items-center gap-2 font-bold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-surface text-accent">
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
          {BRAND_NAME}
        </a>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm text-muted-foreground">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: 'lg' }), 'px-4')}
        >
          Pedí tu turno
        </a>
      </div>
    </header>
  )
}
