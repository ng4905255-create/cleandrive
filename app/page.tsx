import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { WhyUs } from '@/components/why-us'
import { Process } from '@/components/process'
import { Gallery } from '@/components/gallery'
import { Testimonial } from '@/components/testimonial'
import { ContactCta } from '@/components/contact-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Process />
        <Gallery />
        <Testimonial />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
