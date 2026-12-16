import Hero from "../components/Hero";
import { ArrowRight, Bird, CalendarDays, FileText, Users } from "lucide-react";

const shortcuts = [
  {
    title: "A Associação",
    description: "Conheça a associação, a sua história e a atividade associativa.",
    href: "#/associacao",
    icon: Users,
  },
  {
    title: "Atividades e eventos",
    description: "Acompanhe as mostras, cedências e iniciativas da AOM.",
    href: "#/atividades",
    icon: CalendarDays,
  },
  {
    title: "Anilhas e documentos",
    description: "Consulte prazos, quotas e documentos úteis para os associados.",
    href: "#/anilhas",
    icon: FileText,
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Explore a AOM</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Tudo sobre a nossa associação</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Consulte informação sobre a associação, as atividades, as exposições e os serviços disponibilizados aos associados.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {shortcuts.map(({ title, description, href, icon: Icon }) => (
              <a key={title} href={href} className="group rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-lg">
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Saber mais <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-secondary/50 p-6 md:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><Bird className="h-5 w-5" /></span>
              <div>
                <h3 className="font-bold text-lg">Exposições ornitológicas</h3>
                <p className="mt-1 text-sm text-muted-foreground">Consulte informação e registos das exposições organizadas pela AOM.</p>
              </div>
            </div>
            <a href="#/exposicoes" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Ver exposições <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
