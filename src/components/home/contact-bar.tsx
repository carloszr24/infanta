import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Pending } from '@/components/pending'
import { site } from '@/content/site'
import { texts as t } from '@/content/texts'
import { addressHref, addressText, displayPhone, telHref, whatsappHref } from '@/lib/contact'

export function ContactBar() {
  const href = addressHref()
  return (
    <header className="border-b-2 border-gold bg-primary text-sm text-primary-foreground">
      {/* Escritorio: dirección, teléfono y email */}
      <div className="mx-auto hidden max-w-5xl items-center justify-between gap-4 px-4 py-2.5 md:flex">
        <span className="flex items-center gap-2">
          <MapPin className="size-4 text-gold" aria-hidden />
          {href ? <a href={href} target="_blank" rel="noopener">{addressText()}</a> : <Pending>dirección</Pending>}
        </span>
        <span className="flex items-center gap-2">
          <Phone className="size-4 text-gold" aria-hidden />
          {site.phone ? <a href={telHref(site.phone)}>{displayPhone(site.phone)}</a> : <Pending>teléfono</Pending>}
        </span>
        <span className="flex items-center gap-2">
          <Mail className="size-4 text-gold" aria-hidden />
          {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <Pending>email</Pending>}
        </span>
      </div>
      {/* Móvil: teléfono y WhatsApp con el mensaje ya escrito */}
      <div className="flex items-center justify-around px-4 py-2.5 md:hidden">
        <span className="flex items-center gap-2">
          <Phone className="size-4 text-gold" aria-hidden />
          {site.phone ? <a href={telHref(site.phone)}>{t.contact.call}</a> : <Pending>teléfono</Pending>}
        </span>
        {site.whatsapp !== false && (
          <span className="flex items-center gap-2">
            <MessageCircle className="size-4 text-gold" aria-hidden />
            {site.whatsapp ? (
              <a href={whatsappHref(site.whatsapp, t.contact.whatsappMessage)} target="_blank" rel="noopener">
                {t.contact.whatsapp}
              </a>
            ) : (
              <Pending>WhatsApp</Pending>
            )}
          </span>
        )}
      </div>
    </header>
  )
}
