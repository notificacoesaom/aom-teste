import { CalendarDays, MapPin, Clock, CheckCircle2 } from "lucide-react";
import cartazImg from "@/assets/cartaz.jpeg";
import logoImg from "@/assets/logo-exposicao.png";

export default function Exposicoes() {
  return (
    <section id="exposicoes" className="relative overflow-hidden bg-[oklch(0.22_0.04_160)] py-20 text-white md:py-24">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="mx-auto w-full max-w-xl">
            <img src={cartazImg} alt="Cartaz da MorAves 2026" className="h-auto w-full rounded-2xl object-contain shadow-2xl" />
          </div>
          <div>
            <div className="mb-6 flex items-center gap-4">
              <img src={logoImg} alt="Logótipo MorAves" className="h-16 w-16 object-contain sm:h-20 sm:w-20" />
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Exposição Ornitológica</span>
                <h1 className="font-display text-4xl font-bold sm:text-5xl">MorAves 2026</h1>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 ring-1 ring-white/15">
              <CheckCircle2 className="h-4 w-4" /> Edição concluída
            </span>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80">
              A primeira Exposição Ornitológica MorAves, organizada pela Associação Ornitológica Montemorense. Consulte abaixo os detalhes, o regulamento e o registo fotográfico da edição.
            </p>
            <div className="mt-8 space-y-4 text-sm text-white/85">
              <div className="flex items-center gap-3"><CalendarDays className="h-5 w-5 shrink-0 text-primary-glow" /><span>Novembro de 2026</span></div>
              <div className="flex items-center gap-3"><Clock className="h-5 w-5 shrink-0 text-primary-glow" /><span>Consulte os horários da edição no detalhe do evento</span></div>
              <div className="flex items-center gap-3"><MapPin className="h-5 w-5 shrink-0 text-primary-glow" /><span>Pavilhão do Parque das Feiras · Montemor-o-Novo</span></div>
            </div>
            <a href="#/exposicoes" className="mt-9 inline-flex items-center rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Ver informação da exposição
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
