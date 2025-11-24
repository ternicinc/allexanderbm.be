import Link from "next/link";

export const metadata = {
  title: "Documenten | Portfolio Elektriciteit & Constructie",
  description:
    "Download het meest recente cv en overige documenten die de projecten ondersteunen."
};

export default function DocumentenPage() {
  return (
    <main className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">
          Documenten
        </p>
        <h1 className="text-4xl font-semibold text-inkt">
          Cv en ondersteuning
        </h1>
        <p className="max-w-2xl text-sm text-neutral-600">
          Alle bestanden die horen bij het portfolio. Vervang of vul de map
          <code className="mx-1 rounded bg-neutral-100 px-1 py-0.5 text-[0.8rem]">
            public/docs
          </code>
          aan om nieuwe versies te publiceren.
        </p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2">
        <article className="card space-y-3">
          <h2 className="text-xl font-semibold text-inkt">Curriculum Vitae</h2>
          <p className="text-sm text-neutral-600">
            Overzicht van opleidingen, projecten, tools en certificaten.
          </p>
          <a
            href="/docs/cv-allexander.pdf"
            download
            className="inline-flex items-center justify-center rounded-full bg-inkt px-5 py-2 text-sm font-semibold text-white transition hover:bg-neutral-900"
          >
            Download CV (PDF)
          </a>
        </article>

        <article className="card space-y-3">
          <h2 className="text-xl font-semibold text-inkt">Projectbundel</h2>
          <p className="text-sm text-neutral-600">
            Samenvatting van schema’s, lastenboeken en extra referenties. Voeg
            eigen PDF&apos;s toe en link ze hier.
          </p>
          <Link
            href="/projecten"
            className="inline-flex items-center justify-center rounded-full border border-inkt px-5 py-2 text-sm font-semibold text-inkt transition hover:bg-inkt hover:text-white"
          >
            Naar projecten
          </Link>
        </article>
      </section>
    </main>
  );
}

