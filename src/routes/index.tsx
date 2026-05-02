import { createFileRoute, Link } from "@tanstack/react-router";
import { AcainLogo } from "@/components/AcainLogo";
import { Button } from "@/components/ui/button";
import { Check, Video, Users, Sparkles, ArrowRight, Calendar, GraduationCap, Star, Award } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Academia do Intérprete — Aprenda linguagem de sinais" },
      { name: "description", content: "Academia do Intérprete: ensino híbrido de linguagem de sinais com aulas ao vivo, trilhas e turmas reais." },
      { property: "og:title", content: "Academia do Intérprete — Linguagem de sinais com método híbrido" },
      { property: "og:description", content: "Aulas ao vivo, vídeos guiados e turmas presenciais." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav — fundo branco com sombra sutil */}
      <header className="sticky top-0 z-30 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-1">
          <AcainLogo />
          <div className="flex items-center gap-3">
            <Link to="/auth" className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors">Entrar</Link>
            <Button asChild variant="default" size="sm">
              <Link to="/auth" search={{ mode: "signup" }}>Criar conta</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-gradient-hero text-white overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-primary/40 blur-3xl" />
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur text-xs font-medium border border-white/20">
                <Sparkles className="h-3.5 w-3.5 text-accent" /> Modelo híbrido único
              </span>
              <h1 className="mt-5 text-5xl sm:text-6xl font-bold leading-[1.05] text-balance">
                Aprenda <span className="text-accent">linguagem de sinais</span> com a Academia do Intérprete
              </h1>
              <p className="mt-5 text-lg text-white/80 max-w-lg">
                Aulas ao vivo com professores reais, trilha guiada com vídeos e turmas que te acompanham até à fluência.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="accent">
                  <Link to="/auth" search={{ mode: "signup" }}>Inscrever-se <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white">
                  <Link to="/dashboard">Ver demonstração</Link>
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-white/70">
                <div className="flex items-center gap-2"><Check className="h-4 w-4 text-accent" /> 7 dias grátis</div>
                <div className="flex items-center gap-2"><Check className="h-4 w-4 text-accent" /> Sem cartão</div>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative hidden lg:flex justify-center items-center">
              <div className="rounded-3xl overflow-hidden shadow-2xl bg-white/5 ring-1 ring-white/10">
                <img
                  src="/hero.png"
                  alt="Alunos praticando linguagem de sinais"
                  className="w-full max-w-md object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-card text-card-foreground rounded-2xl p-4 shadow-2xl flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-success/15 flex items-center justify-center">
                  <Video className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Aula ao vivo agora</p>
                  <p className="text-sm font-semibold">Prof. Marina · Nível 2</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground rounded-2xl px-4 py-3 shadow-yellow">
                <p className="text-2xl font-bold">+1.200</p>
                <p className="text-xs">alunos ativos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: Users, value: "+1.200", label: "Alunos Ativos" },
            { icon: GraduationCap, value: "+50", label: "Professores" },
            { icon: Video, value: "+500", label: "Aulas realizadas" },
            { icon: Star, value: "4.9", label: "Avaliação média" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2">
              <div className="h-11 w-11 rounded-xl bg-primary-soft flex items-center justify-center text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <p className="text-3xl font-bold text-foreground">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold">Um método que funciona</h2>
          <p className="mt-3 text-muted-foreground">Combinamos o melhor do ensino digital com o calor humano das aulas presenciais.</p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Video, title: "Vídeos com sinais reais", desc: "Lições curtas, demonstradas por professores nativos da Língua de Sinais." },
            { icon: Calendar, title: "Aulas ao vivo semanais", desc: "Encontros em vídeo com a sua turma e professor titular." },
            { icon: Users, title: "Comunidade ativa", desc: "Chat por turma, prática entre colegas e mentorias diretas." },
          ].map((f) => (
            <div key={f.title} className="p-6 rounded-2xl border border-border bg-card hover:shadow-soft transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-primary-soft flex items-center justify-center text-primary">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Illustration section */}
      <section className="bg-secondary/40 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/Illustractive 1.png"
                alt="Professora e aluna praticando linguagem de sinais na Academia do Intérprete"
                className="w-full object-cover"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                <Award className="h-3.5 w-3.5" /> Ensino com propósito
              </span>
              <h2 className="mt-4 text-4xl font-bold leading-snug">
                Mais do que aprender sinais — transformar vidas
              </h2>
              <p className="mt-4 text-muted-foreground">
                Na Academia do Intérprete acreditamos que a comunicação é um direito. O nosso método une tecnologia e afecto para que cada aluno aprenda ao seu ritmo, com professores que realmente ensinam.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Professores certificados em Língua de Sinais",
                  "Turmas pequenas para mais atenção individual",
                  "Acompanhamento do progresso em tempo real",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check className="h-4 w-4 text-success mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8" size="lg">
                <Link to="/auth" search={{ mode: "signup" }}>Começar agora <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold">Escolha seu plano</h2>
            <p className="mt-3 text-muted-foreground">Comece quando quiser, cancele quando precisar.</p>
          </div>
          <div className="mt-14 grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <PlanCard
              name="Mensal"
              price="20.000 Kzs"
              period="/ mês"
              perks={["Acesso a toda a trilha", "1 aula ao vivo / semana", "Chat da turma"]}
            />
            <PlanCard
              name="Semestral"
              price="15.000 Kzs"
              period="/ mês · 6 meses"
              highlight
              badge="Mais escolhido"
              perks={["Tudo do plano Mensal", "Aulas ao vivo ilimitadas", "Mentoria individual mensal", "Certificado por nível"]}
            />
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-muted-foreground border-t border-border">
        © 2026 Academia do Intérprete · Escola de Linguagem de Sinais
      </footer>
    </div>
  );
}

function PlanCard({ name, price, period, perks, highlight, badge }: { name: string; price: string; period: string; perks: string[]; highlight?: boolean; badge?: string }) {
  return (
    <div className={`relative p-8 rounded-3xl border ${highlight ? "border-primary bg-card shadow-glow" : "border-border bg-card"}`}>
      {badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">{badge}</span>
      )}
      <h3 className="text-lg font-semibold">{name}</h3>
      <div className="mt-3 flex items-baseline gap-1 flex-wrap">
        <span className="text-3xl font-bold">{price}</span>
        <span className="text-sm text-muted-foreground">{period}</span>
      </div>
      <ul className="mt-6 space-y-3">
        {perks.map((p) => (
          <li key={p} className="flex items-start gap-2 text-sm">
            <Check className="h-4 w-4 text-success mt-0.5 shrink-0" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <Button asChild className="w-full mt-8" variant={highlight ? "default" : "outline"}>
        <Link to="/auth" search={{ mode: "signup" }}>Começar agora</Link>
      </Button>
    </div>
  );
}
