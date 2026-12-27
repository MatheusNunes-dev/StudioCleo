import { reviews } from "@/config/content";

export function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <section id="avaliacoes" aria-labelledby="avaliacoes-titulo" className="section-y bg-branco">
      <div className="container-site">
        <h2 id="avaliacoes-titulo" className="title-section">
          Quem já passou por aqui.
        </h2>
        <ul className="mt-12 grid gap-12 md:grid-cols-2">
          {reviews.map((review) => (
            <li key={`${review.author}-${review.text}`}>
              <figure>
                <blockquote className="font-serif text-2xl leading-snug">{review.text}</blockquote>
                <figcaption className="mt-5 text-marrom">
                  {review.author},{" "}
                  {review.url ? (
                    <a href={review.url} target="_blank" rel="noopener noreferrer" className="underline">
                      {review.source}
                    </a>
                  ) : (
                    review.source
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
