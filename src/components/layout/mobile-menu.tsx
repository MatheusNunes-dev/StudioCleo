"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { BookingLink } from "@/components/ui/booking-link";
import { Wordmark } from "@/components/ui/wordmark";
import { navigation } from "@/config/content";

/** <dialog> nativo: Escape, foco contido e retorno do foco vêm do navegador. */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Abrir menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="-mr-2.5 grid size-11 place-items-center"
      >
        <Menu aria-hidden size={24} strokeWidth={1.5} />
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-creme text-tinta"
      >
        <div className="container-site flex min-h-full flex-col pb-8">
          <div className="flex min-h-18 shrink-0 items-center justify-between gap-3 py-2">
            <Wordmark />
            <button
              type="button"
              aria-label="Fechar menu"
              onClick={close}
              className="-mr-2.5 grid size-11 place-items-center"
            >
              <X aria-hidden size={24} strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Menu principal" className="my-auto py-8">
            <ul>
              {navigation.map((item) => (
                <li key={item.href} className="border-b border-areia">
                  <a href={item.href} onClick={close} className="block py-4 font-serif text-4xl">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <BookingLink source="menu">Agendar meu horário</BookingLink>
        </div>
      </dialog>
    </div>
  );
}
