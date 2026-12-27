import { siteConfig } from "@/config/site";

/** Wordmark provisório. Para usar o logotipo oficial, troque o conteúdo por <Image />. */
export function Wordmark() {
  const { primary, secondary } = siteConfig.wordmark;
  return (
    <span className="inline-flex flex-col uppercase leading-none">
      <span className="font-serif text-[1.375rem] tracking-[0.12em] sm:text-2xl">{primary}</span>
      <span className="mt-1 text-xs leading-none tracking-[0.16em]">{secondary}</span>
    </span>
  );
}
