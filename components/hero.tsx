import Image from 'next/image'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { whatsappLink } from '@/lib/brand'
import { cn } from '@/lib/utils'

const STATS = [
  { value: 'Pro', label: 'Productos de calidad' },
  { value: 'A mano', label: 'Cuidado en cada detalle' },
  { value: '4', label: 'Servicios especializados' },
]

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <Image
        src="/images/hero.png"
        alt="Camioneta negra siendo pulida en un estudio de detailing"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/30"
        aria-hidden="true"
      />
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-4 py-20 md:px-6">
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-xs uppercase tracking-widest text-accent">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Tu vehículo en buenas manos
        </p>
        <h1 className="max-w-2xl text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
          Vos seguí con lo tuyo. <span className="text-accent">Nosotros lo dejamos brillando.</span>
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Lavado, abrillantado, pulido y detallado interior con productos y materiales profesionales.
          Te ahorramos el tiempo y el trabajo, y le devolvemos a tu auto o camioneta la estética que se
          merece.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants(), 'h-11 px-5 text-base')}
          >
            Consultá por WhatsApp
            <ArrowRight data-icon="inline-end" aria-hidden="true" />
          </a>
          <a
            href="#servicios"
            className={cn(buttonVariants({ variant: 'outline' }), 'h-11 px-5 text-base')}
          >
            Ver servicios
          </a>
        </div>
        <dl className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-border pt-8">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-mono text-2xl font-semibold md:text-3xl">{stat.value}</dd>
              <dd className="mt-1 text-xs text-muted-foreground md:text-sm">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
