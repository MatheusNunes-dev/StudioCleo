import { faq } from "@/config/content";
import { siteConfig } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";

export function getStructuredData() {
  const { address, openingHours, phone, name, description, social } = siteConfig;
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BeautySalon",
        "@id": `${url}/#salao`,
        name,
        description,
        url,
        telephone: phone.e164,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${address.street} - ${address.district}`,
          addressLocality: address.city,
          addressRegion: address.stateCode,
          postalCode: address.postalCode,
          addressCountry: address.countryCode,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: openingHours.days,
          opens: openingHours.opens,
          closes: openingHours.closes,
        },
        ...(social.length > 0 && { sameAs: social.map((item) => item.url) }),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#perguntas`,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
