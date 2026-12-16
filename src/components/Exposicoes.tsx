
import {
  CalendarDays,
  MapPin,
  Clock,
  CheckCircle2,
} from "lucide-react";

import cartazImg from "@/assets/cartaz.jpeg";
import logoImg from "@/assets/logo-exposicao.png";

export default function Exposicoes() {
  return (
    <section
      id="exposicoes"
      className="relative overflow-hidden bg-[oklch(0.22_0.04_160)] py-16 text-white md:py-24"
    >
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">

          {/* Cartaz */}
          <div className="mx-auto w-full max-w-xl">
            <img
              src={cartazImg}
              alt="Cartaz da MorAves 2026"
              className="h-auto w-full rounded-2xl object-contain shadow-2xl"
            />
          </div>

          {/* Informação principal */}
          <div>
            <div className="mb-6 flex items-center gap-4">
              <img
                src={logoImg}
                alt="Logótipo MorAves"
                className="h-20 w-20 shrink-0 object-contain sm:h-24 sm:w-24"
              />

              <div>
                <span className="text-sm font-bold uppercase tracking-[0.16em] text-white/75">
                  Exposição Ornitológica
                </span>

                <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
                  MorAves 2026
                </h1>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-base font-semibold text-white ring-1 ring-white/20">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              Edição concluída
            </span>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/90">
              A primeira Exposição Ornitológica MorAves, organizada pela
              Associação Ornitológica Montemorense. Consulte abaixo os
              detalhes, o regulamento e o registo fotográfico da edição.
            </p>

            <div className="mt-8 space-y-5 text-base text-white/90">

              <div className="flex items-start gap-4">
                <CalendarDays className="mt-1 h-6 w-6 shrink-0 text-primary-glow" />
                <span>Novembro de 2026</span>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-6 w-6 shrink-0 text-primary-glow" />
                <span>
                  Consulte os horários da edição no detalhe do evento.
                </span>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-primary-glow" />
                <span>
                  Pavilhão do Parque das Feiras · Montemor-o-Novo
                </span>
              </div>

            </div>

            <a
              href="#exposicao-2026"
              className="mt-9 inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-4 text-base font-bold text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[oklch(0.22_0.04_160)]"
            >
              Ver informação da exposição
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
