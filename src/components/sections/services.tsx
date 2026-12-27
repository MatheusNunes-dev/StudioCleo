import Image from "next/image";
import servicesImage from "@/assets/fotos/servico-escova.jpg";
import { services } from "@/config/content";

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="servicos-titulo" className="title-section">
            Cuidados para cada momento da sua beleza.
          </h2>
          <p className="mt-6 max-w-[38ch] text-lg leading-relaxed">
            Conheça nossos serviços e encontre o cuidado ideal para você.
          </p>
          <div className="mat mt-10 lg:mt-14 lg:max-w-[26rem]">
            <div className="relative aspect-[3/2] lg:aspect-[4/5]">
              <Image
                src={servicesImage}
                alt="Profissional secando o cabelo de uma cliente"
                fill
                placeholder="blur"
                sizes="(min-width: 64rem) 26rem, 100vw"
                className="photo object-[60%_50%]"
              />
            </div>
          </div>
        </div>
        <div className="space-y-14 lg:col-span-6 lg:col-start-7 lg:space-y-20 lg:pt-3">
          {services.map((group) => (
            <div key={group.title}>
              <h3 className="text-3xl">{group.title}</h3>
              <p className="mt-2 leading-relaxed text-marrom">{group.description}</p>
              <ul className="mt-5 border-t border-dourado">
                {group.items.map((item) => (
                  <li key={item} className="border-b border-areia py-3.5 text-lg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
