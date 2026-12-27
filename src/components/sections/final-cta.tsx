import { BookingLink } from "@/components/ui/booking-link";

export function FinalCta() {
  return (
    <section aria-labelledby="agendar-titulo" className="bg-areia">
      <div className="container-site flex flex-col items-center gap-7 py-14 text-center lg:py-20">
        <h2 id="agendar-titulo" className="title-section leading-[1.15]">
          Reserve um tempo para você.
        </h2>
        <BookingLink source="cta-final">Agendar meu horário</BookingLink>
      </div>
    </section>
  );
}
