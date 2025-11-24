"use client";

import Link from "next/link";
import { useMemo } from "react";
import { PROJECTEN } from "@/data/projects";

export default function Home() {
  const recenteProjecten = useMemo(() => PROJECTEN.slice(0, 2), []);

  return (
    <main className="space-y-16">
      <section className="space-y-6">
        <p className="text-sm uppercase tracking-[0.3em] text-neutral-500">
          Portfolio
        </p>
        <h1 className="text-5xl font-semibold text-inkt">
          Elektriciteit & Constructie
        </h1>
        <p className="max-w-2xl text-lg text-neutral-600">
          Ik documenteer technische projecten voor school en stage in twee
          domeinen: Elektriciteit en Constructie. Bekijk het
          overzicht per schooljaar, download mijn cv of plan een gesprek.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            className="rounded-full bg-inkt px-6 py-2 text-sm font-semibold text-white transition hover:bg-neutral-900"
            href="/projecten"
          >
            Bekijk projecten
          </Link>
          <Link
            className="rounded-full border border-inkt px-6 py-2 text-sm font-semibold text-inkt transition hover:bg-inkt hover:text-white"
            href="/documenten"
          >
            Cv & documenten
          </Link>
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-neutral-200 bg-white/70 p-6 md:grid-cols-2">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">
            Elektriciteit
          </p>
          <h2 className="text-2xl font-semibold text-inkt">
            Energietechnieken & automatisering
          </h2>
          <p className="text-sm text-neutral-600">
            Van KNX-retrofits tot noodstroomkasten: focus op veilige bedrading,
            efficiënte configuratie en duidelijke documentatie volgens AREI.
          </p>
        </div>
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">
            Constructie
          </p>
          <h2 className="text-2xl font-semibold text-inkt">
            Lichtgewicht staal & tijdelijke structuren
          </h2>
          <p className="text-sm text-neutral-600">
            Lastenboeken, FEM-analyses en prefabricage-details voor efficiënte
            montage op werf – telkens met Eurocode-onderbouwing.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">
              Preview
            </p>
            <h2 className="text-2xl font-semibold text-inkt">
              Recente projecten
            </h2>
          </div>
          <Link className="text-sm text-accent underline-offset-2 hover:underline" href="/projecten">
            Alle projecten →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {recenteProjecten.map((project) => (
            <article key={project.id} className="card space-y-3">
              <div className="flex gap-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
                <span>{project.jaar}</span>
                <span>•</span>
                <span>{project.vak}</span>
              </div>
              <h3 className="text-xl font-semibold text-inkt">
                {project.titel}
              </h3>
              <p className="text-sm text-neutral-600">
                {project.korteBeschrijving}
              </p>
              <Link
                href={`/projecten?highlight=${project.id}`}
                className="text-sm text-accent underline-offset-2 hover:underline"
              >
                Open in overzicht
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2" aria-label="Documenten en contact">
        <article className="card space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
              Documenten
            </p>
            <h2 className="text-2xl font-semibold text-inkt">Curriculum Vitae</h2>
          </div>
          <p className="text-sm text-neutral-600">
            Download het meest recente cv met opleidingen, certificaten en stagedetails.
          </p>
          <Link
            href="/documenten"
            className="inline-flex items-center justify-center rounded-full bg-inkt px-5 py-2 text-sm font-semibold text-white transition hover:bg-neutral-900"
          >
            Ga naar documenten
          </Link>
        </article>

        <article className="card space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
              Contact
            </p>
            <h2 className="text-2xl font-semibold text-inkt">Laten we samenwerken</h2>
          </div>
          <p className="text-sm text-neutral-600">
            Boek een gesprek of stuur een bericht met concrete vragen over stage of samenwerking.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-inkt px-5 py-2 text-sm font-semibold text-inkt transition hover:bg-inkt hover:text-white"
          >
            Contactpagina
          </Link>
        </article>
      </section>
    </main>
  );
}

