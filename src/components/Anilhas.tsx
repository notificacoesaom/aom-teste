
import {
  CalendarCheck,
  Wallet,
  FileText,
  Download,
  Clock,
  AlertCircle,
} from "lucide-react";

const DEADLINES = [
  { num: "1.º", date: "01/07/2026" },
  { num: "2.º", date: "01/09/2026" },
  { num: "3.º", date: "01/11/2026" },
  { num: "4.º", date: "15/12/2026" },
  { num: "5.º", date: "01/02/2027" },
  { num: "6.º", date: "01/03/2027" },
];

const FEES = [
  { label: "Quota Anual de Sócio", price: "12,00 €" },
  { label: "Cartão de Sócio (1.ª Inscrição)", price: "3,00 €" },
  { label: "Vinheta Anual FOP", price: "5,00 €" },
];

export default function Anilhas() {
  return (
    <section
      id="anilhas"
      aria-labelledby="titulo-anilhas"
      className="py-16 md:py-24"
    >
      <div className="container-page grid items-start gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">

        {/* Introdução */}
        <div className="lg:sticky lg:top-28">

          <span className="inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-bold uppercase tracking-wider text-primary">
            Anilhas, Quotas e Documentos
          </span>

          <h1
            id="titulo-anilhas"
            className="mt-5 text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl"
          >
            Rastreabilidade oficial e gestão associativa.
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Enquanto associação filiada, encaminhamos os pedidos de anilhas
            oficiais da federação, garantindo numeração única e conformidade
            para exposições nacionais e internacionais.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Consulte os prazos, o preçário e descarregue os documentos
            necessários.
          </p>

        </div>

        {/* Conteúdo */}
        <div className="space-y-7">

          {/* 01 - Calendário de pedidos */}
          <article className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:p-7">

            <div className="flex items-center gap-4">

              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <CalendarCheck className="h-7 w-7" />
              </div>

              <div>
                <span className="font-mono text-sm font-semibold text-muted-foreground">
                  01
                </span>

                <h2 className="text-xl font-bold leading-snug text-foreground sm:text-2xl">
                  Calendário de Pedidos de Anilhas
                </h2>

                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  6 pedidos regulares por ano
                </p>
              </div>

            </div>

            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              As datas indicadas referem-se ao{" "}
              <strong className="text-foreground">
                último dia
              </strong>{" "}
              de cada pedido regular.
            </p>

            {/* Datas */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">

              {DEADLINES.map((deadline) => (

                <div
                  key={deadline.num}
                  className="rounded-xl border border-border/70 bg-secondary/30 p-4 text-center transition hover:border-primary/40 hover:bg-primary/5"
                >
                  <span className="block text-sm font-bold text-primary">
                    {deadline.num} Pedido
                  </span>

                  <span className="mt-2 block font-mono text-base font-bold text-foreground sm:text-lg">
                    {deadline.date}
                  </span>
                </div>

              ))}

            </div>

            {/* Informação de entrega */}
            <div className="mt-6 space-y-4 rounded-xl bg-muted/50 p-5">

              <div className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />

                <p className="text-base leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">
                    Pedidos regulares:
                  </strong>{" "}
                  Tempo expectável de entrega de 2 meses após pedido ao fornecedor.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <AlertCircle className="mt-1 h-5 w-5 shrink-0 text-primary" />

                <p className="text-base leading-relaxed text-muted-foreground">
                  <strong className="text-foreground">
                    Anilhas URGENTES:
                  </strong>{" "}
                  Disponíveis a qualquer altura por{" "}
                  <strong className="text-foreground">
                    20,00 €
                  </strong>{" "}
                  (entrega em aproximadamente 15 dias).
                </p>
              </div>

            </div>

          </article>

          {/* 02 - Quotas e valores */}
          <article className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:p-7">

            <div className="flex items-center gap-4">

              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Wallet className="h-7 w-7" />
              </div>

              <div>
                <span className="font-mono text-sm font-semibold text-muted-foreground">
                  02
                </span>

                <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                  Quotas, Cartão e Vinheta FOP
                </h2>
              </div>

            </div>

            {/* Preçário */}
            <div className="mt-6 divide-y divide-border/60">

              {FEES.map((fee) => (

                <div
                  key={fee.label}
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="text-base leading-relaxed text-muted-foreground">
                    {fee.label}
                  </span>

                  <span className="text-lg font-bold tabular-nums text-foreground">
                    {fee.price}
                  </span>
                </div>

              ))}

            </div>

            <div className="mt-5 rounded-xl bg-muted/50 p-5">

              <p className="text-base leading-relaxed text-muted-foreground">
                A quota anual inclui participação em exposições internas e
                acesso a formações da associação.
              </p>

            </div>

          </article>

          {/* 03 - Documentos */}
          <article className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:p-7">

            <div className="flex items-center gap-4">

              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <FileText className="h-7 w-7" />
              </div>

              <div>
                <span className="font-mono text-sm font-semibold text-muted-foreground">
                  03
                </span>

                <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                  Documentos e Impressos
                </h2>
              </div>

            </div>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Descarregue os ficheiros oficiais para preenchimento dos
              pedidos de anilhas e consulta das tabelas de medidas autorizadas.
            </p>

            {/* Downloads */}
            <div className="mt-6 grid gap-4">

              <a
                href={`${import.meta.env.BASE_URL}docs/pedido-anilhas.xlsx`}
                download
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-secondary/30 p-5 transition hover:border-primary/40 hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >

                <span className="flex min-w-0 items-center gap-4">

                  <Download className="h-7 w-7 shrink-0 text-primary" />

                  <span className="text-base font-bold leading-snug text-foreground">
                    Formulário Pedido de Anilhas
                  </span>

                </span>

                <span className="shrink-0 rounded-lg bg-background px-3 py-2 font-mono text-sm font-bold text-muted-foreground">
                  XLSX
                </span>

              </a>

              <a
                href={`${import.meta.env.BASE_URL}docs/medidas-oficiais-anilhas.pdf`}
                download
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-secondary/30 p-5 transition hover:border-primary/40 hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >

                <span className="flex min-w-0 items-center gap-4">

                  <FileText className="h-7 w-7 shrink-0 text-primary" />

                  <span className="text-base font-bold leading-snug text-foreground">
                    Medidas Oficiais das Anilhas
                  </span>

                </span>

                <span className="shrink-0 rounded-lg bg-background px-3 py-2 font-mono text-sm font-bold text-muted-foreground">
                  PDF
                </span>

              </a>

            </div>

          </article>

        </div>
      </div>
    </section>
  );
}
