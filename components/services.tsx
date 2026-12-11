import { Droplets, Sparkles, Disc3, Armchair } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const SERVICES = [
  {
    icon: Droplets,
    title: 'Lavado completo',
    description:
      'Prelavado con espuma activa, lavado a mano con guante de microfibra y secado sin marcas. Nada de cepillos que rayan.',
    tag: 'Exterior',
  },
  {
    icon: Sparkles,
    title: 'Abrillantado',
    description:
      'Aplicación de ceras y selladores de alta gama que realzan el color y protegen la pintura del sol, el agua y la tierra.',
    tag: 'Protección',
  },
  {
    icon: Disc3,
    title: 'Pulido',
    description:
      'Corrección de pintura con máquina orbital para eliminar micro rayas, swirls y opacidad. Brillo tipo espejo.',
    tag: 'Corrección',
  },
  {
    icon: Armchair,
    title: 'Detallado interior',
    description:
      'Aspirado profundo, limpieza de tapizados, plásticos y vidrios. Tu cabina como el primer día.',
    tag: 'Interior',
  },
]

export function Services() {
  return (
    <section id="servicios" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 md:px-6">
      <SectionHeading
        eyebrow="Servicios"
        title="Todo lo que tu vehículo necesita, en un solo lugar"
        description="Trabajamos con cualquier tipo de vehículo: autos, camionetas, utilitarios y de trabajo."
      />
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map(({ icon: Icon, title, description, tag }) => (
          <li
            key={title}
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-accent/50"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-xl bg-surface text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {tag}
              </span>
            </div>
            <h3 className="mt-6 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
