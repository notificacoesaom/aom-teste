import {
  CalendarDays,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowDown,
} from "lucide-react";

import cartazImg from "@/assets/cartaz.jpeg";
import logoImg from "@/assets/logo-exposicao.png";

export default function Exposicoes() {
  const irParaDetalhes = () => {
    const destino = document.getElementById("exposicao-2026");

    destino?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="exposicoes"
      aria-labelledby="titulo-exposicao"
      className="relative overflow-hidden bg-[oklch(0.22_0.04_160)] py-14 text-white sm:py-18 md:py-24"
    >
      <div className="container-page relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">

          {/* Cartaz da exposição */}
          <div className="mx-auto w-full max-w-xl">
            <img
              src={cartazImg}
              alt="Cartaz oficial da primeira Exposição Ornitológica MorAves 2026"
              className="h-auto w-full rounded-2xl object-contain shadow-2xl"
              fetchPriority="high"
            />
          </div>

          {/* Informação da exposição */}
          <div className="mx-auto w-full max-w-2xl">

            {/* Identificação */}
            <div className="mb-7 flex items-center gap-4 sm:gap-5">
              <img
                src={logoImg}
                alt="Logótipo MorAves"
                className="h-16 w-16 shrink-0 object-contain sm:h-24 sm:w-24"
              />

              <div>
                <span className="mb-1 block text-sm font-bold uppercase tracking-[0.16em] text-white/75 sm:text-base">
                  Exposição Ornitológica
                </span>

                <h1
                  id="titulo-exposicao"
                  className="font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
                >
                  MorAves 2026
                </h1>
              </div>
            </div>

            {/* Estado da edição */}
            <div className="mb-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-base font-semibold text-white ring-1 ring-white/20">
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-primary-glow"
                  aria-hidden="true"
                />
                Edição concluída
              </span>
            </div>

            {/* Descrição */}
            <p className="max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">
              A primeira Exposição Ornitológica MorAves, organizada pela
              Associação Ornitológica Montemorense. Consulte abaixo os
              detalhes, o regulamento e o registo fotográfico desta edição.
            </p>

            {/* Informação essencial */}
            <div className="mt-9 space-y-6 text-base leading-relaxed text-white/90 sm:text-lg">

              <div className="flex items-start gap-4">
                <CalendarDays
                  className="mt-1 h-6 w-6 shrink-0 text-primary-glow"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-white">
                    Data
                  </span>
                  <p>21 e 22 de novembro de 2026</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock
                  className="mt-1 h-6 w-6 shrink-0 text-primary-glow"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-white">
                    Horário
                  </span>
                  <p>
                    Consulte os horários completos nos detalhes da exposição.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin
                  className="mt-1 h-6 w-6 shrink-0 text-primary-glow"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-white">
                    Local
                  </span>
                  <p>
                    Pavilhão do Parque das Feiras, Montemor-o-Novo
                  </p>
                </div>
              </div>

            </div>

            {/* Botão para os detalhes */}
            <button
              type="button"
              onClick={irParaDetalhes}
              className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/40 px-6 py-4 text-base font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[oklch(0.22_0.04_160)] sm:w-auto sm:text-lg"
            >
              Ver informação da exposição

              <ArrowDown
                className="h-5 w-5"
                aria-hidden="true"
              />
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}
