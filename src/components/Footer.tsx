
import { useState } from "react";

import {
  Mail,
  Phone,
  Smartphone,
  MapPin,
  Clock,
  Facebook,
  Copy,
  Check,
} from "lucide-react";

import logo from "@/assets/aom.png";

const IBAN = "PT50 0045 6390 4020 2141 2033 8";

export default function Footer() {
  const [copiado, setCopiado] = useState(false);

  const copiarIBAN = async () => {
    try {
      await navigator.clipboard.writeText(IBAN);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">

      {/* Conteúdo principal */}
      <div className="container-page py-14 lg:py-16">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Coluna 1 - Identidade */}
          <div>

            <div className="flex items-center gap-4">

              <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-primary-foreground/10 p-3">
                <img
                  src={logo}
                  alt="Logótipo da Associação Ornitológica Montemorense"
                  className="h-full w-full object-contain"
                />
              </span>

              <div className="leading-tight">
                <h2 className="font-display text-lg font-bold sm:text-xl">
                  Associação Ornitológica Montemorense
                </h2>

                <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.18em] opacity-70">
                  Desde 2005
                </span>
              </div>

            </div>

            <p className="mt-6 text-base leading-relaxed opacity-85">
              Ornitologia com tradição, ciência e comunidade no coração do Alentejo.
            </p>

            <a
              href="https://www.facebook.com/profile.php?id=100057546965240"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visitar a página da Associação Ornitológica Montemorense no Facebook"
              className="mt-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground/10 transition hover:bg-primary-foreground/20 focus:outline-none focus:ring-2 focus:ring-primary-foreground"
            >
              <Facebook className="h-6 w-6" />
            </a>

          </div>

          {/* Coluna 2 - Contactos */}
          <div>

            <h3 className="mb-5 text-lg font-bold uppercase tracking-wide">
              Contactos
            </h3>

            <div className="space-y-5 text-base">

              <div>
                <a
                  href="tel:+351266877513"
                  className="flex items-center gap-3 font-semibold transition hover:opacity-70"
                >
                  <Phone className="h-5 w-5 shrink-0" />
                  +351 266 877 513
                </a>

                <span className="ml-8 mt-1 block text-xs opacity-70">
                  Chamada para rede fixa nacional
                </span>
              </div>

              <div>
                <a
                  href="tel:+351917219280"
                  className="flex items-center gap-3 font-semibold transition hover:opacity-70"
                >
                  <Smartphone className="h-5 w-5 shrink-0" />
                  +351 917 219 280
                </a>

                <span className="ml-8 mt-1 block text-xs opacity-70">
                  Chamada para rede móvel nacional
                </span>
              </div>

              <a
                href="mailto:aom.direcao@gmail.com"
                className="flex items-start gap-3 font-semibold transition hover:opacity-70"
              >
                <Mail className="mt-1 h-5 w-5 shrink-0" />
                <span className="break-all">
                  aom.direcao@gmail.com
                </span>
              </a>

            </div>
          </div>

          {/* Coluna 3 - Sede */}
          <div>

            <h3 className="mb-5 text-lg font-bold uppercase tracking-wide">
              Sede
            </h3>

            <ul className="space-y-6 text-base">

              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 opacity-85" />

                <span className="leading-relaxed">
                  Rua de Santo António, 26
                  <br />
                  7050-202 Montemor-o-Novo
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 opacity-85" />

                <span className="leading-relaxed">
                  Segunda a sexta-feira
                  <br />
                  Das 13h30 às 15h30
                </span>
              </li>

            </ul>

          </div>

          {/* Coluna 4 - Inscrição e quotas */}
          <div id="inscricao">

            <h3 className="mb-5 text-lg font-bold uppercase tracking-wide">
              Inscrição e Quotas
            </h3>

            <p className="text-base opacity-90">
              Quota anual:
              <strong className="ml-2 text-xl font-bold">
                12,00 €
              </strong>
            </p>

            <a
              href="mailto:aom.direcao@gmail.com?subject=Inscri%C3%A7%C3%A3o%20de%20S%C3%B3cio&body=Gostaria%20de%20solicitar%20a%20minha%20inscri%C3%A7%C3%A3o%20como%20s%C3%B3cio.%0A%0ANome:%0AMorada:%0ANIF:%0AContacto%20Telef%C3%B3nico:"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary-foreground px-5 py-4 text-base font-bold text-primary shadow-md transition hover:bg-primary-foreground/90 focus:outline-none focus:ring-2 focus:ring-primary-foreground focus:ring-offset-2 focus:ring-offset-primary"
            >
              Pedir Inscrição
            </a>

          </div>

        </div>

        {/* IBAN - Secção independente à largura total */}
        <div className="mt-12 border-t border-primary-foreground/15 pt-8">

          <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-5 sm:p-6">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

              <div className="min-w-0">

                <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] opacity-75">
                  IBAN para pagamentos à Associação
                </span>

                <div className="overflow-x-auto overscroll-x-contain pb-1">
                  <span className="block w-max whitespace-nowrap font-mono text-sm font-bold tracking-normal text-primary-foreground sm:text-base">
                    {IBAN}
                  </span>
                </div>

              </div>

              <button
                type="button"
                onClick={copiarIBAN}
                title="Copiar IBAN"
                aria-label="Copiar IBAN"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary-foreground/15 px-6 py-3 text-sm font-bold transition hover:bg-primary-foreground/25 focus:outline-none focus:ring-2 focus:ring-primary-foreground"
              >
                {copiado ? (
                  <>
                    <Check className="h-5 w-5" />
                    IBAN copiado!
                  </>
                ) : (
                  <>
                    <Copy className="h-5 w-5" />
                    Copiar IBAN
                  </>
                )}
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-primary-foreground/15">

        <div className="container-page flex flex-col gap-3 py-6 text-sm opacity-80 sm:flex-row sm:items-center sm:justify-between">

          <span>
            © {new Date().getFullYear()} Associação Ornitológica Montemorense.
            Todos os direitos reservados.
          </span>

          <span className="font-semibold">
            NIPC 507 500 474
          </span>

        </div>

      </div>

    </footer>
  );
}
