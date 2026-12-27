import Image from "next/image";
import mapImage from "@/assets/mapa.svg";
import { siteConfig } from "@/config/site";
import { directionsHref, mapEmbedHref, mapHref, phoneHref, whatsappHref } from "@/lib/links";

const numberClass =
  "inline-block whitespace-nowrap py-1 font-serif text-3xl lining-nums decoration-dourado decoration-1 underline-offset-8 hover:underline";

export function Contact() {
  const { address, openingHours, phone, whatsapp } = siteConfig;
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="contato-titulo" className="title-section">
            Venha nos visitar.
          </h2>
          <address className="mt-10 space-y-8 text-lg not-italic leading-relaxed">
            <div>
              <p>
                {address.street}
                <br />
                {address.district}, {address.city} – {address.stateCode}
                <br />
                CEP {address.postalCode}
              </p>
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="contato-rota"
                className="mt-1 inline-block py-2 font-medium underline decoration-dourado underline-offset-8 hover:decoration-2"
              >
                Traçar rota
              </a>
            </div>
            <p>
              {openingHours.label}
              <br />
              {openingHours.hoursLabel}
            </p>
            <dl className="space-y-5">
              {whatsapp && whatsappHref && (
                <div>
                  <dt className="text-base text-marrom">WhatsApp</dt>
                  <dd>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta="contato-whatsapp"
                      className={numberClass}
                    >
                      {whatsapp.display}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-base text-marrom">Telefone</dt>
                <dd>
                  <a href={phoneHref} data-cta="contato-telefone" className={numberClass}>
                    {phone.display}
                  </a>
                </dd>
              </div>
            </dl>
          </address>
        </div>
        <div className="lg:col-span-7">
          {/* Celular e tablet: mapa próprio em SVG. O mapa do Google carrega só no desktop. */}
          <div className="lg:hidden">
            <a
              href={mapHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="contato-mapa"
              className="relative block aspect-square min-[30rem]:aspect-[16/10] md:aspect-[16/9]"
            >
              <Image
                src={mapImage}
                alt={`Mapa: ${siteConfig.name}, ${address.street}, ${address.district}`}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-creme px-4 py-3 text-sm font-medium">
                Abrir no Google Maps
              </span>
            </a>
            <p className="mt-1 text-right text-xs text-marrom">
              Dados do mapa ©{" "}
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 underline"
              >
                OpenStreetMap
              </a>
            </p>
          </div>
          <iframe
            src={mapEmbedHref}
            title={`Mapa com a localização do ${siteConfig.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="hidden h-full min-h-[30rem] w-full border-0 bg-areia lg:block"
          />
        </div>
      </div>
    </section>
  );
}
