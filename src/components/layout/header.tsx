import { MobileMenu } from "@/components/layout/mobile-menu";
import { BookingLink } from "@/components/ui/booking-link";
import { Wordmark } from "@/components/ui/wordmark";
import { navigation } from "@/config/content";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-areia bg-creme">
      <div className="container-site flex min-h-18 items-center justify-between gap-3 py-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <a href="#inicio" className="min-w-0 justify-self-start">
          <Wordmark />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-9 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-block py-3 decoration-dourado underline-offset-8 hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-1 justify-self-end">
          {/* Abaixo de 360px o agendamento fica no menu e no hero. */}
          <div className="hidden min-[360px]:block">
            <BookingLink source="header" compact>
              Agendar
            </BookingLink>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
