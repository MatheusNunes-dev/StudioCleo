import Image from "next/image";
import bridesImage from "@/assets/fotos/noiva-costas.jpg";
import { BookingLink } from "@/components/ui/booking-link";

export function Brides() {
  return (
    <section id="noivas" aria-labelledby="noivas-titulo" className="bg-marrom text-creme">
      <div className="container-site section-y grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="mat lg:col-span-5">
          <div className="relative aspect-[4/5]">
            <Image
              src={bridesImage}
              alt="Noiva de costas com trança solta e flores no cabelo"
              fill
              placeholder="blur"
              sizes="(min-width: 64rem) 38vw, 100vw"
              className="photo object-top"
            />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="noivas-titulo" className="title-section">
            Para o dia em que todos os olhares são seus.
          </h2>
          <p className="mt-7 max-w-[50ch] text-lg leading-relaxed">
            Penteado e maquiagem pensados para o vestido, o horário da cerimônia e o seu jeito. Conte a data e as suas
            referências, e combinamos os detalhes com você.
          </p>
          <div className="mt-9">
            <BookingLink source="noivas" variant="light">
              Falar sobre meu casamento
            </BookingLink>
          </div>
        </div>
      </div>
    </section>
  );
}
