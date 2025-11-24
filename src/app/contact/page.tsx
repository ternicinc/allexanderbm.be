export const metadata = {
  title: "Contact | Portfolio Elektriciteit & Constructie",
  description:
    "Plan een gesprek of stuur een bericht voor samenwerkingen in elektriciteit en constructie."
};

export default function ContactPage() {
  return (
    <main className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">
          Contact
        </p>
        <h1 className="text-4xl font-semibold text-inkt">Samenwerken?</h1>
        <p className="max-w-2xl text-sm text-neutral-600">
          Ik ben beschikbaar voor stageopdrachten, freelance ondersteuning en
          peer-feedback. Gebruik onderstaande kanalen of stel een kennismaking
          voor.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="card space-y-3">
          <h2 className="text-xl font-semibold text-inkt">Direct contact</h2>
          <ul className="space-y-2 text-sm text-neutral-700">
            <li>
              <span className="font-medium text-inkt">E-mail:</span>{" "}
              <a
                href="mailto:allexander@allexanderb.be"
                className="text-accent underline-offset-2 hover:underline"
              >
                allexander@allexanderb.be
              </a>
            </li>
            <li>
              <span className="font-medium text-inkt">Telefoon:</span>{" "}
              <a className="text-accent" href="tel:+3249210359">
                +32 492 10 35 9
              </a>
            </li>
            <li>
              <span className="font-medium text-inkt">LinkedIn:</span>{" "}
              <a
                href="https://www.linkedin.com/in/allexanderbm"
                target="_blank"
                rel="noreferrer"
                className="text-accent underline-offset-2 hover:underline"
              >
                linkedin.com/in/allexanderbm
              </a>
            </li>
          </ul>
        </article>

        <article className="card space-y-3">
          <h2 className="text-xl font-semibold text-inkt">
            Voorstel voor gesprek
          </h2>
          <p className="text-sm text-neutral-600">
            Mail een korte beschrijving van het project en geef twee mogelijke
            tijdstippen. Ik antwoord binnen 48 uur met een bevestiging of
            alternatief.
          </p>
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-white/60 p-4 text-xs text-neutral-500">
            Tip: vermeld gewenste vakrichting (Elektriciteit of Constructie) en
            verwachte deadline.
          </div>
        </article>
      </section>
    </main>
  );
}

