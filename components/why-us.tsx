import Image from 'next/image'
import { BadgeCheck, Clock, HandHeart, ShieldCheck } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const REASONS = [
  {
    icon: BadgeCheck,
    title: 'Productos de primera',
    description: 'Shampoo pH neutro, microfibras premium y ceras profesionales. Nada genérico.',
  },
  {
    icon: ShieldCheck,
    title: 'Cero riesgo de daños',
    description: 'Técnicas seguras para cada superficie. Tu pintura no sufre, la mejoramos.',
  },
  {
    icon: Clock,
    title: 'Te ahorramos tiempo',
    description: 'Olvidate de lavar el fin de semana. Lo dejás, seguís con tu día y lo retirás impecable.',
  },
  {
    icon: HandHeart,
    title: 'Asesoramiento real',
    description: 'Te explicamos cómo mantenerlo para que conserve su valor a la hora de vender o permutar.',
  },
]

export function WhyUs() {
  return (
    <section id="por-que" className="scroll-mt-16 bg-surface/40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-24 md:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Por qué elegirnos"
            title="Técnica de detailer, trato de vecino"
            description="Sabemos que tu vehículo es tu herramienta de trabajo o tu orgullo. Por eso lo tratamos como si fuera nuestro."
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex flex-col gap-3">
                <Icon className="size-6 text-accent" aria-hidden="true" />
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
          <Image
            src="/images/pulido.png"
            alt="Pulidora orbital trabajando sobre pintura negra con reflejo tipo espejo"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-border bg-background/80 p-4 backdrop-blur-md">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">Dato técnico</p>
            <p className="mt-1 text-sm leading-relaxed">
              Un pulido profesional corrige micro rayas y opacidad, y recupera el brillo original de la
              pintura.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
