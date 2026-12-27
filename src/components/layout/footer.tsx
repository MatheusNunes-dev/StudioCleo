import { Wordmark } from "@/components/ui/wordmark";
import { navigation } from "@/config/content";
import { siteConfig } from "@/config/site";
import { phoneHref, whatsappHref } from "@/lib/links";

const linkClass = "inline-block py-1 underline-offset-4 hover:underline";

export function Footer() {
  const { address, phone, social, whatsapp } = siteConfig;
  return (
    <footer className="bg-tinta text-sm text-creme">
      <div className="container-site flex flex-col gap-5 py-7 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-y-3 md:py-6 xl:flex-nowrap">
        <Wordmark />
        <nav aria-label="Rodapé" className="md:order-last md:w-full xl:order-none xl:w-auto">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <address className="not-italic md:text-right">
          <p>
            {address.street}, {address.district}, {address.city}
          </p>
          <ul className="flex flex-wrap gap-x-5 md:justify-end">
            {whatsapp && whatsappHref && (
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="rodape-whatsapp"
                  className={linkClass}
                >
                  WhatsApp {whatsapp.display}
                </a>
              </li>
            )}
            <li>
              <a href={phoneHref} data-cta="rodape-telefone" className={linkClass}>
                Telefone {phone.display}
              </a>
            </li>
            {social.map((item) => (
              <li key={item.url}>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </address>
      </div>
    </footer>
  );
}
