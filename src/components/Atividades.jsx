
import { useState } from "react";
import {
  Calendar,
  MapPin,
  Image as ImageIcon,
  Tag,
  FileText,
  Download,
  X,
} from "lucide-react";

// =====================================================
// CARTAZES DOS EVENTOS
// =====================================================

import cartazFeiraLuz from "../assets/cartaz-feira-da-luz-2026.jpeg";
import cartazMorAves from "../assets/cartaz.jpeg";

// =====================================================
// GALERIA DE FOTOGRAFIAS - MORAVES 2026
// =====================================================

const imagensMorAves = import.meta.glob(
  "../assets/moraves-2026/*.webp",
  { eager: true, import: "default" }
);

// =====================================================
// GALERIA DE FOTOGRAFIAS - FEIRA DA LUZ 2026
// =====================================================

const imagensFeiraLuz = import.meta.glob(
  "../assets/feira-luz-2026/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" }
);

// Organizar fotografias por ordem numérica
const fotosMorAves = Object.entries(imagensMorAves)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url);

const fotosFeiraLuz = Object.entries(imagensFeiraLuz)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url);

// =====================================================
// LISTA DE ATIVIDADES
// =====================================================

const ATIVIDADES_LIST = [
  {
    id: "feira-luz-2026",
    titulo: "Feira da Luz 2026 (Mostra e Cedência)",
    tipo: "Feira Anual",
    data: "2 a 7 de Setembro de 2026",
    local: "Parque Municipal de Exposições, Montemor-o-Novo",
    descricao:
      "Visite o nosso espaço na Feira da Luz e descubra uma grande variedade de aves de diferentes espécies e mutações, criadas pelos nossos associados.",
    estado: "Realizada",
    cartaz: cartazFeiraLuz,
    regulamento: `${import.meta.env.BASE_URL}docs/Regulamento-Feira-da-Luz-2026.pdf`,
    fichaInscricao: `${import.meta.env.BASE_URL}docs/Ficha-inscricao-feira-da-luz-2026.pdf`,
    fotos: fotosFeiraLuz,
  },
  {
    id: "mora-ves-2026",
    titulo: "1.ª Exposição Ornitológica MorAves 2026",
    tipo: "Exposição",
    data: "21 e 22 de Novembro de 2026",
    local: "Pavilhão do Parque das Feiras, Montemor-o-Novo",
    descricao:
      "Primeira edição da Exposição Ornitológica MorAves, organizada pela Associação Ornitológica Montemorense.",
    estado: "Realizada",
    cartaz: cartazMorAves,
    regulamento: "",
    fichaInscricao: "",
    fotos: fotosMorAves,
  },
];

// =====================================================
// COMPONENTE PRINCIPAL
// =====================================================

export default function Atividades() {
  const [filtro, setFiltro] = useState("todas");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const atividadesFiltradas = ATIVIDADES_LIST.filter((ativ) => {
    if (filtro === "todas") return true;
    return ativ.tipo === filtro;
  });

  return (
    <section
      id="atividades"
      className="w-full py-16 md:py-24 bg-secondary/20 relative"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* CABEÇALHO */}
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-sm md:text-base font-bold uppercase tracking-[0.2em] text-primary">
            Dinâmica Associativa
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Atividades, Mostras e Eventos
          </h2>

          <p className="mt-6 text-lg md:text-xl leading-relaxed text-muted-foreground">
            Acompanhe a nossa agenda anual, participe nas mostras e cedências
            mensais de aves e reveja os melhores momentos dos nossos eventos.
          </p>

          {/* FILTROS */}
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {[
              { valor: "todas", texto: "Todas as Atividades" },
              { valor: "Feira Anual", texto: "Feira Anual (Montemor)" },
              { valor: "Exposição", texto: "Exposições" },
            ].map((opcao) => (
              <button
                key={opcao.valor}
                onClick={() => setFiltro(opcao.valor)}
                className={`rounded-full px-5 py-3 text-base font-semibold transition ${
                  filtro === opcao.valor
                    ? "bg-primary text-primary-foreground shadow"
                    : "bg-card border border-border text-foreground hover:bg-secondary"
                }`}
              >
                {opcao.texto}
              </button>
            ))}
          </div>
        </div>

        {/* CARTÕES DOS EVENTOS */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 items-start gap-6 lg:gap-8">
          {atividadesFiltradas.map((ativ) => (
            <article
              key={ativ.id}
              className="w-full h-fit flex flex-col rounded-2xl border border-border bg-card overflow-hidden shadow-[var(--shadow-card)]"
            >
              {/* CARTAZ */}
              <div className="relative aspect-[4/3] w-full bg-secondary/60 border-b border-border overflow-hidden flex items-center justify-center p-2">
                {ativ.cartaz ? (
                  <button
                    type="button"
                    className="w-full h-full cursor-zoom-in"
                    onClick={() => setSelectedImage(ativ.cartaz)}
                    aria-label={`Ampliar cartaz de ${ativ.titulo}`}
                  >
                    <img
                      src={ativ.cartaz}
                      alt={ativ.titulo}
                      className="w-full h-full object-contain hover:scale-105 transition duration-300"
                    />
                  </button>
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center text-muted-foreground">
                    <ImageIcon className="h-12 w-12 text-primary/40 mb-3" />
                    <span className="text-base font-semibold">
                      Espaço para Cartaz Oficial
                    </span>
                  </div>
                )}
              </div>

              {/* INFORMAÇÃO DO EVENTO */}
              <div className="p-6 sm:p-8 flex flex-col gap-7">

                {/* TIPO, ESTADO E DESCRIÇÃO */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
                      <Tag className="h-4 w-4" />
                      {ativ.tipo}
                    </span>

                    <span className="text-sm font-bold px-4 py-2 rounded-full bg-muted text-muted-foreground">
                      {ativ.estado}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl md:text-3xl font-bold text-foreground leading-snug">
                    {ativ.titulo}
                  </h3>

                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {ativ.descricao}
                  </p>

                  {/* DATA E LOCAL */}
                  <div className="mt-7 space-y-4 text-base md:text-lg text-muted-foreground">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                      <span className="font-semibold text-foreground">
                        {ativ.data}
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                      <span>{ativ.local}</span>
                    </div>
                  </div>
                </div>

                {/* DOCUMENTOS PARA DOWNLOAD */}
                {(ativ.regulamento || ativ.fichaInscricao) && (
                  <div className="pt-6 border-t border-border/60">
                    <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground block mb-4">
                      Documentos para Download
                    </span>

                    <div className="flex flex-col sm:flex-row gap-3">
                      {ativ.regulamento && (
                        <a
                          href={ativ.regulamento}
                          download
                          className="flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary/30 px-5 py-3 hover:bg-secondary transition text-base font-semibold text-foreground flex-1"
                        >
                          <FileText className="h-5 w-5 text-primary" />
                          Regulamento
                        </a>
                      )}

                      {ativ.fichaInscricao && (
                        <a
                          href={ativ.fichaInscricao}
                          download
                          className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 hover:bg-primary/90 transition text-base font-semibold text-primary-foreground flex-1 shadow-sm"
                        >
                          <Download className="h-5 w-5" />
                          Ficha de Inscrição
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* GALERIA DE FOTOGRAFIAS */}
                <div className="pt-6 border-t border-border">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="text-base font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <ImageIcon className="h-5 w-5 text-primary" />
                      Galeria de Fotos
                    </span>

                    <span className="text-sm text-muted-foreground">
                      {ativ.fotos.length > 0
                        ? `${ativ.fotos.length} fotografias`
                        : "Fotografias em breve"}
                    </span>
                  </div>

                  {ativ.fotos.length > 0 ? (
                    <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                      {ativ.fotos.map((foto, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setSelectedImage(foto)}
                          aria-label={`Ampliar fotografia ${index + 1} de ${ativ.titulo}`}
                          className="aspect-square w-full rounded-lg overflow-hidden border border-border cursor-zoom-in hover:opacity-90 transition hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <img
                            src={foto}
                            alt={`Fotografia ${index + 1} de ${ativ.titulo}`}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-border bg-secondary/30 p-7 text-center">
                      <ImageIcon className="h-10 w-10 mx-auto text-primary/40 mb-3" />
                      <p className="text-base text-muted-foreground">
                        Ainda não existem fotografias disponíveis para este evento.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* JANELA DE AMPLIAÇÃO DAS FOTOGRAFIAS */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setSelectedImage(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Imagem ampliada"
        >
          <div
            className="relative max-w-6xl max-h-[90vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 sm:right-4 rounded-full bg-white/10 hover:bg-white/20 p-2 text-white transition flex items-center justify-center shadow-lg"
              aria-label="Fechar imagem"
            >
              <X className="h-6 w-6" />
            </button>

            <img
              src={selectedImage}
              alt="Imagem ampliada"
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
            />
          </div>
        </div>
      )}
    </section>
  );
}
