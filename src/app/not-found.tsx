import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-site flex min-h-dvh flex-col items-start justify-center">
      <h1 className="title-section">Página não encontrada.</h1>
      <p className="mt-5 text-lg">O endereço pode ter mudado ou não existir mais.</p>
      <Link href="/" className="mt-8 underline decoration-dourado underline-offset-8">
        Voltar ao início
      </Link>
    </main>
  );
}
