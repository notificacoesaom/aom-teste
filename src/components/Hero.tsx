
import heroImg from "@/assets/hero-birds.jpg";

import {
  ArrowRight,
  Leaf,
  Bird,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[78vh] w-full items-center overflow-hidden bg-[oklch(0.16_0.04_155)] text-white md:min-h-[85vh]"
    >

      {/* Fotografia de fundo */}
      <img
        src={heroImg}
        alt="Aves em ambiente natural"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Sobreposição para melhorar a leitura */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(8,28,19,0.88) 0%, rgba(8,28,19,0.70) 48%, rgba(8,28,19,0.30) 100%)",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10"
        aria-hidden="true"
      />

      {/* Conteúdo */}
      <div className="container-page relative z-10 w-full py-20 sm:py-24 md:py-32">

        <div className="max-w-4xl">

          {/* Identificação da associação */}
          <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/20 px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-lg backdrop-blur-md sm:text-base">

            <Leaf className="h-5 w-5 shrink-0 text-primary-glow" />

            <span>
              Associação Ornitológica Montemorense
            </span>

          </div>

          {/* Título principal */}
          <h1
            id="hero-title"
            className="mt-8 max-w-4xl font-display text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Preservar, criar e celebrar a ornitologia em Montemor.
          </h1>

          {/* Descrição */}
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/95 sm:text-xl md:text-2xl">
            Uma comunidade dedicada à ornitologia, à criação responsável de aves e à partilha de conhecimento entre associados.
          </p>

          {/* Botões */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">

            <a
              href="#/contactos"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-base font-bold text-primary shadow-xl transition duration-200 hover:-translate-y-1 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary sm:text-lg"
            >
              Ser Sócio

              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href="#/associacao"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border-2 border-white/70 bg-black/15 px-8 py-4 text-base font-bold text-white shadow-lg backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary sm:text-lg"
            >
              <Bird className="h-5 w-5" />

              Conhecer a Associação
            </a>

          </div>

          {/* Identificação complementar */}
          <div className="mt-12 flex items-center gap-3 text-sm font-medium text-white/80 sm:text-base">

            <span className="h-px w-10 bg-white/60" />

            Ornitologia, dedicação e comunidade no Alentejo

          </div>

        </div>

      </div>
    </section>
  );
}
