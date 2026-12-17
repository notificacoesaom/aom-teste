
import Hero from "../components/Hero";

import {
  ArrowRight,
  Bird,
  CalendarDays,
  FileText,
  Users,
} from "lucide-react";

const shortcuts = [
  {
    title: "A Associação",
    description:
      "Conheça a associação, a sua história e a atividade associativa.",
    href: "#/associacao",
    icon: Users,
  },
  {
    title: "Atividades e eventos",
    description:
      "Acompanhe as mostras, cedências e iniciativas da AOM.",
    href: "#/atividades",
    icon: CalendarDays,
  },
  {
    title: "Anilhas e documentos",
    description:
      "Consulte prazos, quotas e documentos úteis para os associados.",
    href: "#/anilhas",
    icon: FileText,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Destaque principal */}
      <Hero />

      {/* Acesso às principais áreas da associação */}
      <section
        aria-labelledby="titulo-explorar"
        className="bg-background py-16 text-foreground sm:py-20 md:py-24"
      >
        <div className="container-page">

          {/* Introdução */}
          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-block rounded-full bg-primary/10 px-5 py-2 text-sm font-bold uppercase tracking-wider text-primary">
              Explore a AOM
            </span>

            <h2
              id="titulo-explorar"
              className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl"
            >
              Tudo sobre a nossa associação
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Consulte informação sobre a associação, as atividades,
              as exposições e os serviços disponibilizados aos associados.
            </p>

          </div>

          {/* Cartões de acesso rápido */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {shortcuts.map(({ title, description, href, icon: Icon }) => (

              <a
                key={title}
                href={href}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 sm:p-8"
              >

                {/* Ícone */}
                <span className="mb-6 grid h-14 w-14 place-items-center rounded-xl bg-primary/10 text-primary transition duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-7 w-7" />
                </span>

                {/* Título */}
                <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">
                  {title}
                </h3>

                {/* Descrição */}
                <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">
                  {description}
                </p>

                {/* Ligação */}
                <span className="mt-7 inline-flex items-center gap-2 text-base font-bold text-primary">
                  Saber mais

                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>

              </a>

            ))}

          </div>

          {/* Destaque das exposições */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-secondary/50 p-6 sm:p-8 md:p-10">

            <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

              <div className="flex items-start gap-5">

                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground sm:h-16 sm:w-16">
                  <Bird className="h-7 w-7 sm:h-8 sm:w-8" />
                </span>

                <div>

                  <h3 className="font-display text-xl font-bold sm:text-2xl">
                    Exposições Ornitológicas
                  </h3>

                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                    Consulte informação e registos das exposições
                    organizadas pela Associação Ornitológica Montemorense.
                  </p>

                </div>

              </div>

              <a
                href="#/exposicoes"
                className="inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-base font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                Ver exposições

                <ArrowRight className="h-5 w-5" />
              </a>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}
