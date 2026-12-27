import type { StaticImageData } from "next/image";
import coloracao from "@/assets/fotos/portfolio-coloracao.jpg";
import corte from "@/assets/fotos/portfolio-corte.jpg";
import escova from "@/assets/fotos/portfolio-escova.jpg";
import noiva from "@/assets/fotos/portfolio-noiva.jpg";
import penteado from "@/assets/fotos/portfolio-penteado.jpg";
import unhas from "@/assets/fotos/portfolio-unhas.jpg";
import { siteConfig } from "@/config/site";

/** Textos e listas do site. Serviços e pacotes dependem de confirmação da proprietária. */

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Contato", href: "#contato" },
] as const;

export interface ServiceGroup {
  title: string;
  description: string;
  items: string[];
}

export const services: ServiceGroup[] = [
  {
    title: "Cabelo",
    description: "Do corte à finalização, conforme o seu fio e a sua rotina.",
    items: ["Corte", "Escova", "Coloração", "Hidratação"],
  },
  {
    title: "Unhas",
    description: "Cuidado e acabamento para mãos e pés.",
    items: ["Manicure", "Pedicure"],
  },
  {
    title: "Ocasiões especiais",
    description: "Produção para festas, formaturas e casamentos.",
    items: ["Penteado", "Maquiagem", "Noivas"],
  },
];

export interface PortfolioItem {
  image: StaticImageData;
  alt: string;
  caption: string;
  /** Ponto da foto que deve aparecer no recorte (object-position). */
  focus?: string;
}

/** Fotos provisórias de banco de imagens (CC0). Substituir por trabalhos do Studio Cleo. */
export const portfolio: PortfolioItem[] = [
  { image: penteado, alt: "Coque baixo trançado visto de costas", caption: "Penteado", focus: "42% 50%" },
  { image: coloracao, alt: "Mechas com papel-alumínio sendo aplicadas em cabelo loiro", caption: "Coloração", focus: "50% 50%" },
  { image: corte, alt: "Cabelo curto ondulado visto de costas", caption: "Corte" },
  { image: noiva, alt: "Penteado loiro com presilhas de pérolas e flores", caption: "Noivas", focus: "55% 50%" },
  { image: unhas, alt: "Profissional cuidando das unhas de uma cliente", caption: "Unhas", focus: "60% 50%" },
  { image: escova, alt: "Cabelo loiro solto e em movimento", caption: "Escova", focus: "72% 50%" },
];

export interface MonthlyPackage {
  title: string;
  description: string;
}

export const packages: MonthlyPackage[] = [
  { title: "Cabelo", description: "Escovas e tratamentos distribuídos ao longo do mês." },
  { title: "Unhas", description: "Manicure e pedicure com horários recorrentes." },
  { title: "Combinado", description: "Cabelo e unhas reunidos em um só plano." },
];

export interface Review {
  author: string;
  text: string;
  source: string;
  url?: string;
}

/** Somente avaliações reais e autorizadas. Lista vazia: a seção não é exibida. */
export const reviews: Review[] = [];

export interface FaqItem {
  question: string;
  answer: string;
}

const { address, openingHours, phone, whatsapp } = siteConfig;

export const faq: FaqItem[] = [
  {
    question: "Como faço para agendar?",
    answer: whatsapp
      ? `Envie uma mensagem para o WhatsApp ${whatsapp.display} ou ligue para ${phone.display} e combine o serviço, o dia e o horário.`
      : `Ligue para ${phone.display} no horário de atendimento e combine o serviço, o dia e o horário.`,
  },
  {
    question: "Quais são os dias e horários de atendimento?",
    answer: `${openingHours.label}, das ${openingHours.hoursLabel}.`,
  },
  {
    question: "Onde fica o Studio Cleo?",
    answer: `Na ${address.street}, no bairro ${address.district}, em ${address.city}.`,
  },
  {
    question: "Como consulto os valores?",
    answer:
      "Os valores são informados no contato, de acordo com o serviço. Em cabelos, comprimento e volume podem influenciar.",
  },
  {
    question: "Sou noiva. Com quanta antecedência devo entrar em contato?",
    answer:
      "Assim que tiver a data e o horário da cerimônia. Com isso em mãos, fica mais fácil verificar a agenda.",
  },
];
