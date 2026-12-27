import { Minus, Plus } from "lucide-react";
import { faq } from "@/config/content";

export function Faq() {
  return (
    <section id="perguntas" aria-labelledby="perguntas-titulo" className="section-y bg-branco">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
        <h2 id="perguntas-titulo" className="title-section lg:col-span-4">
          Perguntas frequentes
        </h2>
        <div className="lg:col-span-7 lg:col-start-6">
          {faq.map((item) => (
            <details key={item.question} className="group border-b border-areia">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus aria-hidden size={20} strokeWidth={1.5} className="shrink-0 text-marrom group-open:hidden" />
                <Minus aria-hidden size={20} strokeWidth={1.5} className="hidden shrink-0 text-marrom group-open:block" />
              </summary>
              <p className="max-w-[60ch] pb-6 leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
