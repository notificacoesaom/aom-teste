import { useState } from "react";

import {
  CalendarDays,
  MapPin,
  Clock,
  FileText,
  Award,
  Download,
  Image as ImageIcon,
  X,
} from "lucide-react";

import { EXPOSICOES_HISTORICO } from "@/data/exposicoesData";
import galeriaMoraves2026 from "@/assets/moraves-2026/galeria.json";

export default function ExposicaoSection() {
  const [imagemSelecionada, setImagemSelecionada] = useState<string | null>(null);

  const exposicoes = Array.isArray(EXPOSICOES_HISTORICO)
    ? EXPOSICOES_HISTORICO
    : [];

  const info =
    exposicoes.find((e) => e.status === "atual") || exposicoes[0];

  if (!info) {
    return (
      <section className="bg-background px-4 py-24 text-center text-foreground">
        <p className="text-lg text-muted-foreground">
          A carregar informações da exposição...
        </p>
      </section>
    );
  }

  // Fotografias da MorAves 2026
  const imagensModules = import.meta.glob<string>(
    "../assets/moraves-2026/*.webp",
    { eager: true, import: "default" }
  );

  // A ordem das fotografias é definida no galeria.json
  const listaFotos = galeriaMoraves2026
    .map((foto) => ({
      ...foto,
      url: imagensModules[`../assets/moraves-2026/${foto.src}`],
    }))
    .filter(
      (foto): foto is typeof foto & { url: string } =>
        Boolean(foto.url)
    );

  return (
    <section
      id={`exposicao-${info.ano}`}
      className="relative overflow-hidden border-t border-border/40 bg-background py-16 text-foreground md:py-24"
    >
      <div className="container-page mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Cabeçalho */}
        <div className="mx-auto mb-14 max-w-4xl text-center">

          <span className="mb-5 inline-block rounded-full bg-primary/10 px-5 py-2 text-sm font-bold uppercase tracking-wider text-primary">
            Registo da edição · MorAves {info.ano}
          </span>

          <h2 className="mb-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            {info.titulo}
          </h2>

          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            {info.descricao}
          </p>
        </div>

        {/* Informações principais */}
        <div className="mb-14 grid gap-6 lg:grid-cols-3">

          {/* Detalhes do evento */}
          <div className="flex flex-col justify-between rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
            <div>

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <CalendarDays className="h-7 w-7" />
              </div>

              <h3 className="mb-4 font-display text-2xl font-bold">
                Detalhes do Evento
              </h3>

              <ul className="mt-5 space-y-5 text-base leading-relaxed text-foreground/90">

                <li className="flex items-start gap-3">
                  <CalendarDays className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span>{info.datas}</span>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span>{info.horario}</span>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span>{info.local}</span>
                </li>

              </ul>
            </div>
          </div>

          {/* Regulamento */}
          <div className="flex flex-col justify-between rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
            <div>

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <FileText className="h-7 w-7" />
              </div>

              <h3 className="mb-4 font-display text-2xl font-bold">
                Normas e Regulamento
              </h3>

              <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                Consulte as condições de admissão e escalões de {info.ano}.
              </p>

            </div>

            <a
              href={`${import.meta.env.BASE_URL}docs/regulamento-exposicao-2026.pdf`}
              download="regulamento-exposicao-2026.pdf"
              className="mt-4 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-5 py-4 text-base font-bold text-primary-foreground shadow transition hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <Download className="h-5 w-5 shrink-0" />
              Descarregar Regulamento (PDF)
            </a>
          </div>

          {/* Inscrições */}
          <div className="flex flex-col justify-between rounded-2xl border border-border/60 bg-card p-7 shadow-sm">
            <div>

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Award className="h-7 w-7" />
              </div>

              <h3 className="mb-4 font-display text-2xl font-bold">
                Inscrições de Aves
              </h3>

              <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                Consulte o regulamento e os registos da edição de {info.ano}.
              </p>

            </div>

            <a
              href="https://www.fop.pt/expo.asp?id=664"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center rounded-xl border border-border bg-background px-5 py-4 text-base font-bold shadow-sm transition hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Consultar informação da FOP
            </a>
          </div>

        </div>

        {/* Galeria fotográfica */}
        <div className="rounded-2xl border border-border/60 bg-muted/20 p-5 sm:p-8 md:p-10">

          <div className="mb-8">

            <h3 className="font-display text-2xl font-bold sm:text-3xl">
              Galeria Fotográfica - {info.ano}
            </h3>

            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              {listaFotos.length > 0
                ? `A mostrar ${listaFotos.length} fotografias do evento.`
                : "Registo fotográfico brevemente disponível."}
            </p>

          </div>

          {listaFotos.length > 0 ? (

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {listaFotos.map((foto, index) => (

                <button
                  key={foto.src}
                  type="button"
                  onClick={() => setImagemSelecionada(foto.url)}
                  aria-label={`Ampliar fotografia ${index + 1} da MorAves ${info.ano}`}
                  className="group relative aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl border border-border/80 bg-muted shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >

                  <img
                    src={foto.url}
                    alt={foto.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20">
                    <ImageIcon className="h-10 w-10 text-white opacity-0 drop-shadow-lg transition-opacity group-hover:opacity-100" />
                  </div>

                </button>

              ))}

            </div>

          ) : (

            <div className="rounded-xl border border-dashed border-border bg-background/50 px-5 py-14 text-center">

              <ImageIcon className="mx-auto mb-4 h-12 w-12 text-muted-foreground/40" />

              <p className="text-lg font-semibold text-muted-foreground">
                Ainda não existem fotografias publicadas.
              </p>

              <p className="mt-3 text-sm text-muted-foreground">
                As fotografias são adicionadas através do ficheiro
                <code className="mx-1 rounded bg-muted px-2 py-1 font-semibold text-primary">
                  galeria.json
                </code>
                e da pasta:
              </p>

              <code className="mt-3 inline-block rounded bg-muted px-3 py-2 text-sm font-semibold text-primary">
                src/assets/moraves-2026/
              </code>

            </div>

          )}

        </div>
      </div>

      {/* Fotografia ampliada */}
      {imagemSelecionada && (

        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setImagemSelecionada(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setImagemSelecionada(null);
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Fotografia ampliada"
        >

          <div
            className="relative flex h-full max-h-[90vh] w-full max-w-6xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              onClick={() => setImagemSelecionada(null)}
              className="absolute right-2 top-2 z-50 rounded-full bg-black/70 p-3 text-white transition hover:bg-black sm:right-4 sm:top-4"
              aria-label="Fechar fotografia"
            >
              <X className="h-7 w-7" />
            </button>

            <img
              src={imagemSelecionada}
              alt="Fotografia ampliada da MorAves 2026"
              className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
            />

          </div>
        </div>

      )}

    </section>
  );
}
