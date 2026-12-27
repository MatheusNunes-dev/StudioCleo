/**
 * Dados comerciais do Studio Cleo.
 *
 * Este é o único arquivo a editar quando telefone, endereço ou horário mudarem.
 * Os dados vieram de diretórios públicos e precisam ser confirmados pela
 * proprietária antes da publicação definitiva.
 */

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface SiteConfig {
  name: string;
  wordmark: { primary: string; secondary: string };
  description: string;
  locale: string;
  address: {
    street: string;
    district: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    countryCode: string;
  };
  phone: { display: string; e164: string };
  /** `number`: somente dígitos, com DDI e DDD. Null remove o WhatsApp do site. */
  whatsapp: { display: string; number: string } | null;
  bookingMessage: string;
  openingHours: {
    label: string;
    hoursLabel: string;
    days: DayOfWeek[];
    opens: string;
    closes: string;
  };
  /** Perfis oficiais. A lista vazia oculta o bloco no rodapé. */
  social: { label: string; url: string }[];
}

export const siteConfig: SiteConfig = {
  name: "Studio Cleo Salão de Beleza",
  wordmark: { primary: "Studio Cleo", secondary: "Salão de Beleza" },
  description:
    "Salão de beleza no Juvevê, em Curitiba. Conheça os serviços do Studio Cleo e agende seu horário, de terça a sábado, das 9h às 19h.",
  locale: "pt-BR",
  address: {
    street: "Rua Cândido Mader, 84",
    district: "Juvevê",
    city: "Curitiba",
    state: "Paraná",
    stateCode: "PR",
    postalCode: "80030-300",
    countryCode: "BR",
  },
  phone: { display: "(41) 3362-0621", e164: "+554133620621" },
  whatsapp: { display: "(41) 99824-7622", number: "5541998247622" },
  bookingMessage: "Olá! Gostaria de agendar um horário no Studio Cleo.",
  openingHours: {
    label: "Terça a sábado",
    hoursLabel: "9h às 19h",
    days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:00",
  },
  social: [],
};
