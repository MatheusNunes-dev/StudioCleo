import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { About } from "@/components/sections/about";
import { Brides } from "@/components/sections/brides";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { Packages } from "@/components/sections/packages";
import { Portfolio } from "@/components/sections/portfolio";
import { Reviews } from "@/components/sections/reviews";
import { Services } from "@/components/sections/services";
import { getStructuredData } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getStructuredData()).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#conteudo"
        className="fixed left-4 top-4 z-50 -translate-y-24 bg-tinta px-5 py-3 text-branco focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <Brides />
        <Packages />
        <Reviews />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
