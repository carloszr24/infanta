import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { HolidayNotice } from '@/components/holiday-notice'
import { site } from '@/content/site'
import { texts as t } from '@/content/texts'
import { addressHref, addressText, displayPhone, telHref, whatsappHref } from '@/lib/contact'

/* Solo se enseña lo que ya tenemos en site.ts */
export function ContactBar() {
  const href = addressHref()
  return (
    <header className="border-b-2 border-gold bg-primary text-sm text-primary-foreground">
      <HolidayNotice className="bg-accent px-4 py-2 text-center text-xs text-primary md:text-sm" />
      {/* Escritorio: dirección, teléfono y email */}
      <div className="mx-auto hidden max-w-6xl items-center justify-between gap-4 px-4 py-2.5 md:flex">
        {href && (
          <a href={href} target="_blank" rel="noopener" className="flex items-center gap-2">
            <MapPin className="size-4 text-gold" aria-hidden />{addressText()}
          </a>
        )}
        {site.phone && (
          <a href={telHref(site.phone)} className="flex items-center gap-2">
            <Phone className="size-4 text-gold" aria-hidden />{displayPhone(site.phone)}
          </a>
        )}
        {site.email && (
          <a href={`mailto:${site.email}`} className="flex items-center gap-2">
            <Mail className="size-4 text-gold" aria-hidden />{site.email}
          </a>
        )}
      </div>
      {/* Móvil: llamar, llegar y WhatsApp */}
      <div className="flex items-center justify-around md:hidden">
        {site.phone && (
          <a href={telHref(site.phone)} className="flex min-h-11 items-center gap-2 px-3">
            <Phone className="size-4 text-gold" aria-hidden />{t.bar.call}
          </a>
        )}
        {href && (
          <a href={href} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-2 px-3">
            <MapPin className="size-4 text-gold" aria-hidden />{t.bar.directions}
          </a>
        )}
        {site.whatsapp && (
          <a href={whatsappHref(site.whatsapp, t.contact.whatsappMessage)} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-2 px-3">
            <MessageCircle className="size-4 text-gold" aria-hidden />{t.contact.whatsapp}
          </a>
        )}
      </div>
    </header>
  )
}
