import { siteConfig } from "@/config/site";

const { address, name, phone, whatsapp, bookingMessage } = siteConfig;

export const phoneHref = `tel:${phone.e164}`;

export const whatsappHref = whatsapp
  ? `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(bookingMessage)}`
  : null;

/** Usa o WhatsApp quando houver número configurado; caso contrário, o telefone. */
export const bookingHref = whatsappHref ?? phoneHref;

const mapQuery = encodeURIComponent(
  `${name}, ${address.street}, ${address.district}, ${address.city} - ${address.stateCode}, ${address.postalCode}`,
);

export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
export const mapHref = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const mapEmbedHref = `https://www.google.com/maps?q=${mapQuery}&hl=pt-BR&z=16&output=embed`;
