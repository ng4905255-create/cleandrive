import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'

const WORKS = [
  {
    src: '/images/lavado.png',
    alt: 'Auto azul cubierto de espuma durante un lavado a mano',
    label: 'Lavado con espuma activa',
    className: 'md:col-span-2 md:row-span-2',
  },
  {
    src: '/images/interior.png',
    alt: 'Interior de auto limpio con asientos de cuero negro',
    label: 'Detallado interior',
    className: '',
  },
  {
    src: '/images/hero.png',
    alt: 'Camioneta negra con pintura pulida y brillante',
    label: 'Pulido y abrillantado',
    className: '',
  },
]

export function Gallery() {
  return (
    <section id="trabajos" className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-24 md:px-6">
      <SectionHeading
        eyebrow="Trabajos realizados"
        title="Los resultados hablan solos"
        description="Una muestra de lo que hacemos todos los días. Mirá más en nuestras redes."
      />
      <div className="mt-14 grid auto-rows-[220px] gap-4 md:grid-cols-3">
        {WORKS.map((work) => (
          <figure
            key={work.label}
            className={`group relative overflow-hidden rounded-2xl border border-border ${work.className}`}
          >
            <Image
              src={work.src}
              alt={work.alt}
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur-md">
              {work.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
