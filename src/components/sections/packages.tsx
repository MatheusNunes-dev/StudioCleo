import { BookingLink } from "@/components/ui/booking-link";
import { packages } from "@/config/content";

export function Packages() {
  return (
    <section id="pacotes" aria-labelledby="pacotes-titulo" className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="pacotes-titulo" className="title-section">
            Seu cuidado, todos os meses.
          </h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed">
            Para quem gosta de manter a rotina em dia. Composição e valores são combinados com o salão.
          </p>
          <div className="mt-8">
            <BookingLink source="pacotes">Consultar pacotes</BookingLink>
          </div>
        </div>
        <dl className="lg:col-span-6 lg:col-start-7">
          {packages.map((item) => (
            <div
              key={item.title}
              className="grid gap-2 border-t border-dourado py-7 last:border-b sm:grid-cols-[13rem_1fr] sm:items-baseline"
            >
              <dt className="font-serif text-3xl">{item.title}</dt>
              <dd className="leading-relaxed">{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
