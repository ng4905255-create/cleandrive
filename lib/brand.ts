export const BRAND_NAME = 'Detail Pro'

export const WHATSAPP_NUMBER = '5491100000000'

export const whatsappLink = (message = 'Hola! Quiero consultar por un servicio para mi vehículo.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com/' },
  { label: 'TikTok', href: 'https://tiktok.com/' },
  { label: 'Facebook', href: 'https://facebook.com/' },
  { label: 'WhatsApp', href: whatsappLink() },
]
