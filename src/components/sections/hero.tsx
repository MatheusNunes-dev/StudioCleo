import Image from "next/image";
import heroImage from "@/assets/fotos/hero-cabelo.jpg";
import { BookingLink } from "@/components/ui/booking-link";
import { siteConfig } from "@/config/site";

export function Hero() {
  const { address, openingHours } = siteConfig;
  return (
    <section id="inicio" className="lg:grid lg:min-h-[min(46rem,calc(100dvh-4.5rem))] lg:grid-cols-[1.1fr_1fr]">
      <div className="gutter-bleed flex flex-col justify-center pb-8 pt-7 lg:py-16">
        <p className="text-sm uppercase tracking-[0.08em] text-marrom">Studio Cleo — Juvevê, Curitiba</p>
        <h1 className="title-display mt-4 max-w-[11ch] lg:mt-5">
          Sua beleza merece um cuidado especial.
        </h1>
        <p className="mt-5 max-w-[46ch] lg:mt-6 text-lg leading-relaxed">
          Um espaço dedicado à beleza e ao autocuidado, com serviços para realçar sua personalidade e tornar cada
          momento ainda mais especial.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 lg:mt-8">
          <BookingLink source="hero">Agendar meu horário</BookingLink>
          <a href="#servicos" className="py-3 text-sm font-medium tracking-[0.03em] underline decoration-dourado underline-offset-8 hover:decoration-2">
            Conhecer serviços
          </a>
        </div>
        <p className="mt-4 text-sm text-marrom lg:mt-8">
          {address.district}, {address.city} – {address.stateCode}. {openingHours.label}, {openingHours.hoursLabel}.
        </p>
      </div>
      <div className="relative aspect-[4/5] max-h-[34rem] w-full lg:aspect-auto lg:max-h-none">
        <Image
          src={heroImage}
          alt="Cabelo longo e ondulado com mechas iluminadas, visto de costas"
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 64rem) 48vw, 100vw"
          className="photo-hero object-[50%_10%]"
        />
      </div>
    </section>
  );
}
