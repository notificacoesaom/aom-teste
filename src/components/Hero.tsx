import heroImg from "@/assets/hero-birds.jpg";
import { ArrowRight, Leaf } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[76vh] w-full items-center overflow-hidden md:min-h-[82vh]">
      <img src={heroImg} alt="Aves em ambiente natural" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="container-page relative w-full py-24 md:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-background/15 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white ring-1 ring-white/20 backdrop-blur-md">
            <Leaf className="h-3.5 w-3.5" /> Associação Ornitológica Montemorense
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Preservar, criar e celebrar a ornitologia em Montemor.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Uma comunidade dedicada à ornitologia, à criação responsável de aves e à partilha de conhecimento entre associados.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#/contactos" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary shadow-[var(--shadow-soft)] transition hover:bg-white/90">
              Ser Sócio <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#/associacao" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
              Conhecer a Associação
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
