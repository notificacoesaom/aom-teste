import { useEffect, useState } from "react";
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
// Pasta: src/assets/moraves-2026/
// =====================================================

const imagensMorAves = import.meta.glob(
  "../assets/moraves-2026/*.webp",
  {
    eager: true,
    import: "default",
  }
);

// =====================================================
// GALERIA DE FOTOGRAFIAS - FEIRA DA LUZ
// Pasta: src/assets/feira-luz-2026/
// =====================================================

const imagensFeiraLuz = import.meta.glob(
  "../assets/feira-luz-2026/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    import: "default",
  }
);

// =====================================================
// ORGANIZAÇÃO DAS FOTOGRAFIAS
// =====================================================

const fotosMorAves = Object.entries(imagensMorAves)
  .sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true })
  )
  .map(([, url]) => url);

const fotosFeiraLuz = Object.entries(imagensFeiraLuz)
  .sort(([a], [b]) =>
    a.localeCompare(b, undefined, { numeric: true })
  )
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
  const [selectedImage, setSelectedImage] = useState(null);

  // Fechar imagem ampliada com a tecla Escape
  useEffect(() => {
    if (!selectedImage) return;

    const fecharComEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", fecharComEscape);

    return () => {
      window.removeEventListener("keydown", fecharComEscape);
    };
  }, [selectedImage]);

  // Filtrar atividades
  const atividadesFiltradas = ATIVIDADES_LIST.filter((ativ) => {
    if (filtro === "todas") return true;
    return ativ.tipo === filtro;
  });

  return (
    <section
      id="atividades"
      className="relative w-full bg-secondary/20 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">

        {/* CABEÇALHO */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary md:text-base">
            Dinâmica Associativa
          </span>

          <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            Atividades, Mostras e Eventos
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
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
                type="button"
                onClick={() => setFiltro(opcao.valor)}
                className={`rounded-full px-5 py-3 text-base font-semibold transition ${
                  filtro === opcao.valor
                    ? "bg-primary text-primary-foreground shadow"
                    : "border border-border bg-card text-foreground hover:bg-secondary"
                }`}
              >
                {opcao.texto}
              </button>
            ))}
          </div>
        </div>

        {/* CARTÕES DOS EVENTOS */}
        <div className="mt-14 grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:gap-8">
          {atividadesFiltradas.map((ativ) => (
            <article
              key={ativ.id}
              className="flex h-fit w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
            >
              {/* CARTAZ */}
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-border bg-secondary/60 p-2">
                {ativ.cartaz ? (
                  <button
                    type="button"
                    className="h-full w-full cursor-zoom-in"
                    onClick={() => setSelectedImage(ativ.cartaz)}
                    aria-label={`Ampliar cartaz de ${ativ.titulo}`}
                  >
                    <img
                      src={ativ.cartaz}
                      alt={ativ.titulo}
                      className="h-full w-full object-contain transition duration-300 hover:scale-105"
                    />
                  </button>
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 text-center text-muted-foreground">
                    <ImageIcon className="mb-3 h-12 w-12 text-primary/40" />
                    <span className="text-base font-semibold">
                      Espaço para Cartaz Oficial
                    </span>
                  </div>
                )}
              </div>

              {/* INFORMAÇÃO DO EVENTO */}
              <div className="flex flex-col gap-7 p-6 sm:p-8">

                {/* TIPO, ESTADO E DESCRIÇÃO */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
                      <Tag className="h-4 w-4" />
                      {ativ.tipo}
                    </span>

                    <span className="rounded-full bg-muted px-4 py-2 text-sm font-bold text-muted-foreground">
                      {ativ.estado}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold leading-snug text-foreground md:text-3xl">
                    {ativ.titulo}
                  </h3>

                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {ativ.descricao}
                  </p>

                  {/* DATA E LOCAL */}
                  <div className="mt-7 space-y-4 text-base text-muted-foreground md:text-lg">
                    <div className="flex items-start gap-3">
                      <Calendar className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                      <span className="font-semibold text-foreground">
                        {ativ.data}
                      </span>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                      <span>{ativ.local}</span>
                    </div>
                  </div>
                </div>

                {/* DOCUMENTOS PARA DOWNLOAD */}
                {(ativ.regulamento || ativ.fichaInscricao) && (
                  <div className="border-t border-border/60 pt-6">
                    <span className="mb-4 block text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      Documentos para Download
                    </span>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      {ativ.regulamento && (
                        <a
                          href={ativ.regulamento}
                          download
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-secondary/30 px-5 py-3 text-base font-semibold text-foreground transition hover:bg-secondary"
                        >
                          <FileText className="h-5 w-5 text-primary" />
                          Regulamento
                        </a>
                      )}

                      {ativ.fichaInscricao && (
                        <a
                          href={ativ.fichaInscricao}
                          download
                          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-base font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
                        >
                          <Download className="h-5 w-5" />
                          Ficha de Inscrição
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* GALERIA DE FOTOGRAFIAS */}
                <div className="border-t border-border pt-6">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-base font-bold uppercase tracking-wider text-muted-foreground">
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
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                      {ativ.fotos.map((foto, index) => (
                        <button
                          key={`${ativ.id}-${index}`}
                          type="button"
                          onClick={() => setSelectedImage(foto)}
                          aria-label={`Ampliar fotografia ${index + 1} de ${ativ.titulo}`}
                          className="aspect-square w-full cursor-zoom-in overflow-hidden rounded-lg border border-border transition hover:scale-[1.03] hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <img
                            src={foto}
                            alt={`Fotografia ${index + 1} de ${ativ.titulo}`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-border bg-secondary/30 p-7 text-center">
                      <ImageIcon className="mx-auto mb-3 h-10 w-10 text-primary/40" />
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Imagem ampliada"
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-6xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 flex items-center justify-center rounded-full bg-white/10 p-2 text-white shadow-lg transition hover:bg-white/20 sm:right-4"
              aria-label="Fechar imagem"
            >
              <X className="h-6 w-6" />
            </button>

            <img
              src={selectedImage}
              alt="Imagem ampliada"
              className="max-h-[85vh] max-w-full rounded-2xl border border-white/10 object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
