import Image from "next/image";
import aboutImage from "@/assets/fotos/sobre-corte.jpg";

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="bg-areia">
      <div className="container-site section-y grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h2 id="sobre-titulo" className="title-section max-w-[14ch]">
            Um salão de bairro, no Juvevê.
          </h2>
          <p className="mt-8 max-w-[34ch] font-serif text-3xl leading-[1.25]">
            Cada atendimento começa por uma conversa: o que você gosta, como é a sua rotina e o que espera do resultado.
          </p>
          <p className="mt-8 max-w-[48ch] text-lg leading-relaxed">
            O Studio Cleo fica na Rua Cândido Mader, em Curitiba. É um lugar para cuidar do cabelo, das unhas e de você,
            sem pressa.
          </p>
        </div>
        <div className="mat lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-[4/5]">
            <Image
              src={aboutImage}
              alt="Corte de cabelo feito com tesoura"
              fill
              placeholder="blur"
              sizes="(min-width: 64rem) 38vw, 100vw"
              className="photo object-[45%_50%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
