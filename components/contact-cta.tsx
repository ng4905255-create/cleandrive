import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { SOCIAL_LINKS, whatsappLink } from '@/lib/brand'
import { cn } from '@/lib/utils'

export function ContactCta() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 md:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-16 md:px-16">
        <div
          className="absolute -right-24 -top-24 size-72 rounded-full bg-accent/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Pedí tu turno</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            ¿Tu vehículo pide a gritos una renovación?
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Escribinos por WhatsApp, contanos qué tenés y te pasamos precio y disponibilidad. Sin
            compromiso.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants(), 'mt-8 h-12 px-6 text-base')}
          >
            <MessageCircle data-icon="inline-start" aria-hidden="true" />
            Escribinos por WhatsApp
          </a>
        </div>
        <ul className="relative mt-12 flex flex-wrap gap-3">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/40 px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                {link.label}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
