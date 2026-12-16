
import { History, Target, Users } from "lucide-react";

export default function Associacao() {
  return (
    <div id="associacao" className="py-16 md:py-24 bg-background">
      <div className="container-page space-y-20 md:space-y-24">

        {/* 1. História e Quem Somos */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <History className="h-8 w-8 text-primary shrink-0" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              A Nossa História
            </h2>
          </div>

          <div className="max-w-4xl">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Fundada em 2005, a Associação Ornitológica Montemorense nasceu
              da vontade de...
            </p>

            <p className="mt-4 text-sm italic text-muted-foreground/70">
              A história da associação será atualizada com o texto oficial
              a disponibilizar pela Direção.
            </p>
          </div>
        </section>

        {/* 2. Missão, Visão e Valores */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              A Nossa Identidade
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Os princípios que orientam a Associação Ornitológica Montemorense.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">

            {/* Missão */}
            <div className="p-7 md:p-8 rounded-2xl bg-card border border-border shadow-sm">
              <Target className="h-10 w-10 text-primary mb-5" />

              <h3 className="font-bold text-2xl mb-4 text-foreground">
                Missão
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Promover a ornitologia e a atividade associativa.
              </p>

              <p className="mt-3 text-sm italic text-muted-foreground/70">
                Texto oficial a aguardar.
              </p>
            </div>

            {/* Visão */}
            <div className="p-7 md:p-8 rounded-2xl bg-card border border-border shadow-sm">
              <Target className="h-10 w-10 text-primary mb-5" />

              <h3 className="font-bold text-2xl mb-4 text-foreground">
                Visão
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed">
                A identidade e os objetivos futuros da associação.
              </p>

              <p className="mt-3 text-sm italic text-muted-foreground/70">
                Texto oficial a aguardar.
              </p>
            </div>

            {/* Valores */}
            <div className="p-7 md:p-8 rounded-2xl bg-card border border-border shadow-sm">
              <Users className="h-10 w-10 text-primary mb-5" />

              <h3 className="font-bold text-2xl mb-4 text-foreground">
                Valores
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Os princípios e valores que representam a associação.
              </p>

              <p className="mt-3 text-sm italic text-muted-foreground/70">
                Texto oficial a aguardar.
              </p>
            </div>

          </div>
        </section>

        {/* 3. Órgãos Sociais */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Órgãos Sociais
            </h2>

            <p className="mt-3 text-lg text-muted-foreground">
              Conheça os membros responsáveis pelos diferentes órgãos
              da Associação Ornitológica Montemorense.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

            {/* Direção */}
            <div className="p-7 bg-muted rounded-2xl border border-border">
              <h3 className="font-bold text-2xl mb-5 border-b border-primary/20 pb-3">
                Direção
              </h3>

              <ul className="space-y-4 text-base md:text-lg text-muted-foreground">
                <li>
                  <strong className="text-foreground">Liberata Borralho</strong>
                  <span className="block text-sm">Presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Nelson Coelho</strong>
                  <span className="block text-sm">Vice-presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Joaquim Reis</strong>
                  <span className="block text-sm">Tesoureiro</span>
                </li>
                <li>
                  <strong className="text-foreground">Manuel Pereira</strong>
                  <span className="block text-sm">Secretário</span>
                </li>
                <li>
                  <strong className="text-foreground">Daniel Teixeira</strong>
                  <span className="block text-sm">1.º Suplente</span>
                </li>
                <li>
                  <strong className="text-foreground">Ricardo Gonçalves</strong>
                  <span className="block text-sm">2.º Suplente</span>
                </li>
              </ul>
            </div>

            {/* Assembleia Geral */}
            <div className="p-7 bg-muted rounded-2xl border border-border">
              <h3 className="font-bold text-2xl mb-5 border-b border-primary/20 pb-3">
                Assembleia Geral
              </h3>

              <ul className="space-y-4 text-base md:text-lg text-muted-foreground">
                <li>
                  <strong className="text-foreground">Ricardo Pinto</strong>
                  <span className="block text-sm">Presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Pedro Pereira</strong>
                  <span className="block text-sm">Vice-presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Andreia Fernandes</strong>
                  <span className="block text-sm">Secretária</span>
                </li>
              </ul>
            </div>

            {/* Conselho Fiscal */}
            <div className="p-7 bg-muted rounded-2xl border border-border">
              <h3 className="font-bold text-2xl mb-5 border-b border-primary/20 pb-3">
                Conselho Fiscal
              </h3>

              <ul className="space-y-4 text-base md:text-lg text-muted-foreground">
                <li>
                  <strong className="text-foreground">João Serrano</strong>
                  <span className="block text-sm">Presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">José Alvito</strong>
                  <span className="block text-sm">Relator</span>
                </li>
                <li>
                  <strong className="text-foreground">Fernando Branca</strong>
                  <span className="block text-sm">Secretário</span>
                </li>
                <li>
                  <strong className="text-foreground">Luis Lérias</strong>
                  <span className="block text-sm">Suplente</span>
                </li>
              </ul>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
