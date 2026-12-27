import Image from "next/image";
import { portfolio } from "@/config/content";

export function Portfolio() {
  return (
    <section id="portfolio" aria-labelledby="portfolio-titulo" className="section-y">
      <div className="container-site">
        <h2 id="portfolio-titulo" className="title-section text-center">
          Cor, corte e acabamento.
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 lg:mt-16 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
          {portfolio.map((item) => (
            <li key={item.caption}>
              <figure>
                <div className="mat">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 64rem) 28vw, 45vw"
                      className="photo"
                      style={{ objectPosition: item.focus }}
                    />
                  </div>
                </div>
                <figcaption className="caption pt-4 text-center">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
