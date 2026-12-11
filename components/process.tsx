import { SectionHeading } from '@/components/section-heading'

const STEPS = [
  {
    title: 'Nos encontrás',
    description: 'Mirás nuestros trabajos en Instagram, TikTok o Facebook y ves los resultados reales.',
  },
  {
    title: 'Nos escribís',
    description: 'Consultás por WhatsApp. Te asesoramos según tu vehículo y lo que necesita.',
  },
  {
    title: 'Lo dejás tranquilo',
    description: 'Coordinamos el turno. Trabajamos con cuidado, productos de calidad y sin apuros.',
  },
  {
    title: 'Lo retirás impecable',
    description: 'Te lo entregamos renovado y con tips para mantenerlo en buenas condiciones.',
  },
]

export function Process() {
  return (
    <section id="proceso" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 md:px-6">
      <SectionHeading
        eyebrow="Cómo trabajamos"
        title="Simple, claro y sin vueltas"
        description="Desde que nos descubrís hasta que nos recomendás, te acompañamos con confianza en cada paso."
      />
      <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-3 bg-background p-6">
            <span className="font-mono text-sm text-accent">{String(index + 1).padStart(2, '0')}</span>
            <h3 className="text-lg font-semibold">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
