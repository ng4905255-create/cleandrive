import { Quote } from 'lucide-react'

export function Testimonial() {
  return (
    <section aria-label="Testimonio" className="border-y border-border bg-surface/40">
      <figure className="mx-auto max-w-3xl px-4 py-20 text-center md:px-6">
        <Quote className="mx-auto size-8 text-accent" aria-hidden="true" />
        <blockquote className="mt-6 text-balance text-xl font-medium leading-relaxed md:text-2xl">
          {
            '"Uso la camioneta para la obra todos los días y no tenía tiempo de limpiarla. La dejé, me asesoraron sobre cómo cuidarla y me la entregaron como nueva. Ahora vuelvo siempre."'
          }
        </blockquote>
        <figcaption className="mt-6 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">Cristian</span> · Trabaja en construcción
        </figcaption>
      </figure>
    </section>
  )
}
