
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  Smartphone,
  Send,
  Facebook,
} from "lucide-react";

export default function ContactosPage() {
  return (
    <section
      aria-labelledby="titulo-contactos"
      className="bg-background py-16 text-foreground md:py-24"
    >
      <div className="container-page">

        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-block rounded-full bg-primary/10 px-5 py-2 text-sm font-bold uppercase tracking-wider text-primary">
            Estamos disponíveis
          </span>

          <h1
            id="titulo-contactos"
            className="mt-5 font-display text-4xl font-bold sm:text-5xl md:text-6xl"
          >
            Contactos
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Para informações sobre a associação, inscrições, anilhas ou
            atividades, pode contactar a Associação Ornitológica
            Montemorense através dos seguintes meios.
          </p>

        </div>

        {/* Cartões de contacto */}
        <div className="mx-auto mt-12 grid max-w-6xl gap-7 md:grid-cols-2">

          {/* Contactos diretos */}
          <article className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">

            <div className="flex items-center gap-4">

              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Phone className="h-7 w-7" />
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold">
                  Contactos diretos
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Entre em contacto connosco
                </p>
              </div>

            </div>

            <div className="mt-8 space-y-6">

              {/* Telefone fixo */}
              <div>
                <a
                  href="tel:+351266877513"
                  className="flex items-center gap-4 rounded-xl p-3 transition hover:bg-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <Phone className="h-6 w-6 shrink-0 text-primary" />

                  <span className="text-lg font-bold text-foreground sm:text-xl">
                    +351 266 877 513
                  </span>
                </a>

                <p className="ml-14 mt-1 text-sm text-muted-foreground">
                  Chamada para rede fixa nacional
                </p>
              </div>

              {/* Telemóvel */}
              <div>
                <a
                  href="tel:+351917219280"
                  className="flex items-center gap-4 rounded-xl p-3 transition hover:bg-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <Smartphone className="h-6 w-6 shrink-0 text-primary" />

                  <span className="text-lg font-bold text-foreground sm:text-xl">
                    +351 917 219 280
                  </span>
                </a>

                <p className="ml-14 mt-1 text-sm text-muted-foreground">
                  Chamada para rede móvel nacional
                </p>
              </div>

              {/* Email */}
              <a
                href="mailto:aom.direcao@gmail.com"
                className="flex items-center gap-4 rounded-xl p-3 transition hover:bg-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <Mail className="h-6 w-6 shrink-0 text-primary" />

                <span className="break-all text-base font-bold text-foreground sm:text-lg">
                  aom.direcao@gmail.com
                </span>
              </a>

            </div>

            {/* Botão de email */}
            <a
              href="mailto:aom.direcao@gmail.com?subject=Contacto%20-%20AOM"
              className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <Send className="h-5 w-5" />
              Enviar mensagem
            </a>

          </article>

          {/* Sede da associação */}
          <article className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">

            <div className="flex items-center gap-4">

              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="h-7 w-7" />
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold">
                  Sede da Associação
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Visite-nos em Montemor-o-Novo
                </p>
              </div>

            </div>

            {/* Morada */}
            <div className="mt-8 rounded-xl bg-muted/40 p-5">

              <div className="flex items-start gap-4">

                <MapPin className="mt-1 h-6 w-6 shrink-0 text-primary" />

                <div>
                  <h3 className="text-base font-bold text-foreground">
                    Morada
                  </h3>

                  <p className="mt-2 text-lg leading-relaxed text-muted-foreground">
                    Rua de Santo António, 26
                    <br />
                    7050-202 Montemor-o-Novo
                  </p>
                </div>

              </div>

            </div>

            {/* Horário */}
            <div className="mt-5 rounded-xl bg-muted/40 p-5">

              <div className="flex items-start gap-4">

                <Clock className="mt-1 h-6 w-6 shrink-0 text-primary" />

                <div>
                  <h3 className="text-base font-bold text-foreground">
                    Horário de atendimento
                  </h3>

                  <p className="mt-2 text-lg leading-relaxed text-muted-foreground">
                    Segunda a sexta-feira
                    <br />
                    Das 13h30 às 15h30
                  </p>
                </div>

              </div>

            </div>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/profile.php?id=100057546965240"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border border-border bg-background px-6 py-4 text-base font-bold text-foreground transition hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <Facebook className="h-5 w-5 text-primary" />
              Visitar página do Facebook
            </a>

          </article>

        </div>

        {/* Nota final */}
        <div className="mx-auto mt-10 max-w-3xl text-center">

          <p className="text-sm leading-relaxed text-muted-foreground">
            A Associação Ornitológica Montemorense está disponível para
            esclarecer dúvidas e prestar informações aos seus associados
            e a todos os interessados na ornitologia.
          </p>

        </div>

      </div>
    </section>
  );
}
