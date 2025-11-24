"use client";

import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { PROJECTEN, Project, Subject } from "@/data/projects";

const VAKKEN: Subject[] = ["Elektriciteit", "Constructie"];

export default function ProjectenPage() {
  const searchParams = useSearchParams();
  const highlightId = searchParams.get("highlight");
  const [jaarFilter, setJaarFilter] = useState<string>("alles");
  const [vakFilter, setVakFilter] = useState<string>("alles");
  const [zoekTerm, setZoekTerm] = useState<string>("");
  const [actiefProject, setActiefProject] = useState<Project | null>(
    PROJECTEN[0]
  );

  useEffect(() => {
    if (!highlightId) return;
    const project = PROJECTEN.find((item) => item.id === highlightId);
    if (project) {
      setActiefProject(project);
      setJaarFilter(project.jaar);
      setVakFilter(project.vak);
    }
  }, [highlightId]);

  const jaren = useMemo(
    () =>
      Array.from(new Set(PROJECTEN.map((project) => project.jaar))).sort(
        (a, b) => b.localeCompare(a)
      ),
    []
  );

  const vakStatistieken = useMemo(() => {
    return VAKKEN.map((vak) => ({
      vak,
      aantal: PROJECTEN.filter((project) => project.vak === vak).length
    }));
  }, []);

  const pinnedProjecten = useMemo(() => {
    return PROJECTEN.filter((project) => project.pinned === true);
  }, []);

  const featuredProjecten = useMemo(() => {
    return PROJECTEN.filter((project) => project.featured === true);
  }, []);

  const currentProjecten = useMemo(() => {
    return PROJECTEN.filter((project) => project.current === true);
  }, []);

  const gefilterdeProjecten = useMemo(() => {
    const term = zoekTerm.trim().toLowerCase();
    return PROJECTEN.filter((project) => {
      const matchJaar =
        jaarFilter === "alles" ? true : project.jaar === jaarFilter;
      const matchVak =
        vakFilter === "alles" ? true : project.vak === vakFilter;
      const matchZoekterm = term
        ? [project.titel, project.korteBeschrijving, project.details]
            .join(" ")
            .toLowerCase()
            .includes(term)
        : true;
      return matchJaar && matchVak && matchZoekterm;
    });
  }, [jaarFilter, vakFilter, zoekTerm]);

  const totaalProjecten = PROJECTEN.length;

  return (
    <main className="space-y-12">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">
          Overzicht
        </p>
        <h1 className="text-4xl font-semibold text-inkt">Projecten</h1>
        <p className="max-w-3xl text-sm text-neutral-600">
          Filter per schooljaar, vakgebied of zoekwoord. Klik op een kaart om de
          volledige fiche te openen in het rechterframe met extra context en
          beelden.
        </p>
      </header>

      <section
        aria-label="Filters"
        className="rounded-2xl border border-neutral-200 bg-white/70 p-6 shadow-sm"
      >
        <div className="grid gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-2 text-sm font-medium text-neutral-700">
            Schooljaar
            <select
              value={jaarFilter}
              onChange={(event) => setJaarFilter(event.target.value)}
              className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-base text-inkt focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            >
              <option value="alles">Alle jaren</option>
              {jaren.map((jaar) => (
                <option key={jaar} value={jaar}>
                  {jaar}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-neutral-700">
            Vakgebied
            <select
              value={vakFilter}
              onChange={(event) => setVakFilter(event.target.value)}
              className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-base text-inkt focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
            >
              <option value="alles">Alle vakken</option>
              {VAKKEN.map((vak) => (
                <option key={vak} value={vak}>
                  {vak}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-neutral-700">
            Zoekwoord
            <div className="relative">
              <input
                type="search"
                value={zoekTerm}
                onChange={(event) => setZoekTerm(event.target.value)}
                placeholder="Zoek op titel of beschrijving"
                className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-base text-inkt focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
              {zoekTerm && (
                <button
                  type="button"
                  onClick={() => setZoekTerm("")}
                  className="absolute inset-y-0 right-2 rounded-full px-2 text-sm text-neutral-500 hover:text-accent focus:outline-none"
                  aria-label="Zoekveld leegmaken"
                >
                  ✕
                </button>
              )}
            </div>
          </label>
        </div>
      </section>

      <section
        aria-label="Projectstatistieken"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="rounded-2xl border border-neutral-200 bg-white/70 p-4 shadow-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Totaal
          </p>
          <p className="mt-2 text-4xl font-semibold text-inkt">
            {totaalProjecten}
          </p>
          <p className="text-sm text-neutral-600">Gepubliceerde projecten</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white/70 p-4 shadow-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Recentste jaar
          </p>
          <p className="mt-2 text-2xl font-semibold text-inkt">
            {jaren[0]}
          </p>
          <p className="text-sm text-neutral-600">Laatste oplevering</p>
        </div>
        {vakStatistieken.map((stat) => (
          <div
            key={stat.vak}
            className="rounded-2xl border border-neutral-200 bg-white/70 p-4 shadow-sm"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
              {stat.vak}
            </p>
            <p className="mt-2 text-2xl font-semibold text-inkt">
              {stat.aantal}
            </p>
            <div className="mt-3 h-2 rounded-full bg-neutral-200">
              <div
                className="h-full rounded-full bg-accent transition-[width]"
                style={{ width: `${(stat.aantal / totaalProjecten) * 100}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-neutral-600">
              {((stat.aantal / totaalProjecten) * 100).toFixed(0)}% van portfolio
            </p>
          </div>
        ))}
      </section>

      {(pinnedProjecten.length > 0 || featuredProjecten.length > 0 || currentProjecten.length > 0) && (
        <section className="space-y-6">
          {currentProjecten.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="text-2xl font-semibold text-inkt">
                  Huidige projecten
                </h2>
                <p className="text-sm text-neutral-500">
                  {currentProjecten.length}{" "}
                  {currentProjecten.length === 1 ? "project" : "projecten"}
                </p>
              </div>
              <div className="grid gap-4">
                {currentProjecten.map((project) => {
                  const isSelected = project.id === actiefProject?.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiefProject(project)}
                      className={`card text-left transition ${
                        isSelected
                          ? "border-accent bg-white"
                          : "hover:border-accent/40"
                      }`}
                      aria-expanded={isSelected}
                    >
                      <div className="flex flex-wrap gap-3">
                        <span className="chip">{project.jaar}</span>
                        <span className="chip">{project.vak}</span>
                        <span className="chip bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          Huidig
                        </span>
                      </div>
                      <div className="mt-3 space-y-2">
                        <h3 className="text-lg font-semibold text-inkt">
                          {project.titel}
                        </h3>
                        <p className="text-sm text-neutral-600">
                          {project.korteBeschrijving}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {pinnedProjecten.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="text-2xl font-semibold text-inkt">
                  Gepinde projecten
                </h2>
                <p className="text-sm text-neutral-500">
                  {pinnedProjecten.length}{" "}
                  {pinnedProjecten.length === 1 ? "project" : "projecten"}
                </p>
              </div>
              <div className="grid gap-4">
                {pinnedProjecten.map((project) => {
                  const isSelected = project.id === actiefProject?.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiefProject(project)}
                      className={`card text-left transition ${
                        isSelected
                          ? "border-accent bg-white"
                          : "hover:border-accent/40"
                      }`}
                      aria-expanded={isSelected}
                    >
                      <div className="flex flex-wrap gap-3">
                        <span className="chip">{project.jaar}</span>
                        <span className="chip">{project.vak}</span>
                        <span className="chip bg-accent/10 text-accent">
                          Gepind
                        </span>
                        {project.current && (
                          <span className="chip bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                            Huidig
                          </span>
                        )}
                      </div>
                      <div className="mt-3 space-y-2">
                        <h3 className="text-lg font-semibold text-inkt">
                          {project.titel}
                        </h3>
                        <p className="text-sm text-neutral-600">
                          {project.korteBeschrijving}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {featuredProjecten.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="text-2xl font-semibold text-inkt">
                  Uitgelichte projecten
                </h2>
                <p className="text-sm text-neutral-500">
                  {featuredProjecten.length}{" "}
                  {featuredProjecten.length === 1 ? "project" : "projecten"}
                </p>
              </div>
              <div className="grid gap-4">
                {featuredProjecten.map((project) => {
                  const isSelected = project.id === actiefProject?.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiefProject(project)}
                      className={`card text-left transition ${
                        isSelected
                          ? "border-accent bg-white"
                          : "hover:border-accent/40"
                      }`}
                      aria-expanded={isSelected}
                    >
                      <div className="flex flex-wrap gap-3">
                        <span className="chip">{project.jaar}</span>
                        <span className="chip">{project.vak}</span>
                        <span className="chip bg-accent/10 text-accent">
                          Uitgelicht
                        </span>
                        {project.current && (
                          <span className="chip bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                            Huidig
                          </span>
                        )}
                      </div>
                      <div className="mt-3 space-y-2">
                        <h3 className="text-lg font-semibold text-inkt">
                          {project.titel}
                        </h3>
                        <p className="text-sm text-neutral-600">
                          {project.korteBeschrijving}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-2xl font-semibold text-inkt">Projecten - Resultaten</h2>
            <p className="text-sm text-neutral-500">
              {gefilterdeProjecten.length}{" "}
              {gefilterdeProjecten.length === 1 ? "project" : "projecten"}
            </p>
          </div>
          {gefilterdeProjecten.length === 0 ? (
            <p className="rounded-xl border border-dashed border-neutral-300 bg-white/70 px-4 py-8 text-center text-neutral-500">
              Geen projecten gevonden met deze combinatie. Pas de filters aan of
              wis de zoekterm.
            </p>
          ) : (
            <div className="grid gap-4">
              {gefilterdeProjecten.map((project) => {
                const isSelected = project.id === actiefProject?.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiefProject(project)}
                    className={`card text-left transition ${
                      isSelected
                        ? "border-accent bg-white"
                        : "hover:border-accent/40"
                    }`}
                    aria-expanded={isSelected}
                  >
                    <div className="flex flex-wrap gap-3">
                      <span className="chip">{project.jaar}</span>
                      <span className="chip">{project.vak}</span>
                      {project.current && (
                        <span className="chip bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          Huidig
                        </span>
                      )}
                    </div>
                    <div className="mt-3 space-y-2">
                      <h3 className="text-lg font-semibold text-inkt">
                        {project.titel}
                      </h3>
                      <p className="text-sm text-neutral-600">
                        {project.korteBeschrijving}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <aside className="space-y-4">
          <div className="card sticky top-28 space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">
              Detailframe
            </p>
            {actiefProject ? (
              <>
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-neutral-500">
                  <span>{actiefProject.jaar}</span>
                  <span>•</span>
                  <span>{actiefProject.vak}</span>
                  {actiefProject.current && (
                    <>
                      <span>•</span>
                      <span className="chip bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] normal-case tracking-normal">
                        Huidig
                      </span>
                    </>
                  )}
                </div>
                <h3 className="text-2xl font-semibold text-inkt">
                  {actiefProject.titel}
                </h3>
                <p className="text-sm text-neutral-600">
                  {actiefProject.details}
                </p>
                <p className="text-sm text-neutral-600">
                  {actiefProject.beschrijvingLang2}
                </p>
                <ul className="space-y-1 text-sm text-neutral-700">
                  {actiefProject.leerpunten.map((punt) => (
                    <li key={punt} className="flex gap-2">
                      <span aria-hidden="true" className="text-accent">
                        •
                      </span>
                      {punt}
                    </li>
                  ))}
                </ul>
                {actiefProject.links && (
                  <div className="flex flex-wrap gap-3 text-sm">
                    {actiefProject.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent underline-offset-2 hover:underline"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2">
                  {actiefProject.images.map((image) => (
                    <div
                      key={image.src}
                      className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={400}
                        height={260}
                        className="h-auto w-full"
                      />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-sm text-neutral-500">
                Selecteer een project om details en beelden te bekijken.
              </p>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}

