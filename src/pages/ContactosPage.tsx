import { Clock, Mail, MapPin, Phone, Smartphone } from "lucide-react";

export default function ContactosPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Estamos disponíveis</span>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Contactos</h1>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Para informações sobre a associação, inscrições, anilhas ou atividades, pode contactar a Associação Ornitológica Montemorense através dos seguintes meios.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-xl font-bold">Contactos diretos</h2>
            <div className="mt-5 space-y-4 text-sm">
              <a href="tel:+351266877513" className="flex items-center gap-3 hover:text-primary"><Phone className="h-5 w-5 text-primary" /> +351 266 877 513</a>
              <a href="tel:+351917219280" className="flex items-center gap-3 hover:text-primary"><Smartphone className="h-5 w-5 text-primary" /> +351 917 219 280</a>
              <a href="mailto:aom.direcao@gmail.com" className="flex items-center gap-3 hover:text-primary"><Mail className="h-5 w-5 text-primary" /> aom.direcao@gmail.com</a>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-xl font-bold">Sede da associação</h2>
            <div className="mt-5 space-y-4 text-sm text-muted-foreground">
              <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> Rua de Santo António, 26<br />7050-202 Montemor-o-Novo</p>
              <p className="flex items-start gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> Segunda a sexta-feira, das 13h30 às 15h30</p>
            </div>
            <a className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90" href="mailto:aom.direcao@gmail.com?subject=Contacto%20-%20AOM">Enviar mensagem</a>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted-foreground">Os contactos e o horário apresentados foram mantidos a partir da versão atual do site.</p>
      </div>
    </section>
  );
}
