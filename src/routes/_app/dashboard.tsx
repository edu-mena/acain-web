import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Flame, Star, Trophy, Video, ArrowRight, BookOpen,
  AlertTriangle, CreditCard, CalendarClock, RefreshCw, ShieldCheck,
} from "lucide-react";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
});

// Dados simulados da subscrição — substituir por dados reais via API
const SUBSCRIPTION = {
  plano: "Semestral",
  preco: "15.000 Kzs",
  periodo: "mês",
  diasRestantes: 12,
  totalDias: 180,
  dataRenovacao: "12 de Junho de 2026",
  estado: "ativo" as "ativo" | "expirado" | "pendente",
};

function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Olá, João 👋</p>
          <h1 className="text-3xl font-bold mt-1">Continue de onde parou</h1>
        </div>
        <Button asChild variant="accent">
          <Link to="/licao">Continuar lição <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Trophy} label="Nível" value="3" tint="primary" />
        <StatCard icon={Star} label="XP total" value="1.420" tint="accent" />
        <StatCard icon={Flame} label="Streak" value="7 dias" tint="destructive" />
        <StatCard icon={BookOpen} label="Progresso" value="42%" tint="success" />
      </div>

      {/* Subscription status */}
      <SubscriptionCard sub={SUBSCRIPTION} />

      {/* Live class highlight */}
      <Card className="overflow-hidden border-0 bg-gradient-brand text-primary-foreground p-6 lg:p-8">
        <div className="flex items-start justify-between flex-wrap gap-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" /> Próxima aula ao vivo
            </span>
            <h2 className="mt-3 text-2xl font-bold">Conversação básica · Nível 2</h2>
            <p className="mt-1 text-white/80 text-sm">Hoje, 19h00 · com Prof. Marina</p>
          </div>
          <Button asChild variant="accent" size="lg">
            <Link to="/aulas"><Video className="h-4 w-4" /> Entrar na aula</Link>
          </Button>
        </div>
      </Card>

      {/* Progress + Alerts */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <h3 className="font-semibold text-lg">Progresso da trilha</h3>
          <div className="mt-5 space-y-5">
            {[
              { label: "Iniciante", pct: 100 },
              { label: "Intermediário", pct: 42 },
              { label: "Avançado", pct: 0 },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">{m.label}</span>
                  <span className="text-muted-foreground">{m.pct}%</span>
                </div>
                <Progress value={m.pct} />
              </div>
            ))}
          </div>
          <Button asChild variant="outline" className="mt-6">
            <Link to="/trilha">Ver trilha completa</Link>
          </Button>
        </Card>

        <Card className="p-6 space-y-4">
          <h3 className="font-semibold text-lg">Avisos</h3>
          <Alert
            tint="destructive"
            icon={AlertTriangle}
            title="Você está atrasado"
            text="Faltam 3 lições para completar a semana."
          />
          <Alert
            tint="accent"
            icon={Star}
            title="Nova aula disponível"
            text="Módulo 4 · Cumprimentos formais."
          />
        </Card>
      </div>
    </div>
  );
}

// ─── Subscription card ────────────────────────────────────────────────────────

type SubState = "ativo" | "expirado" | "pendente";

interface Sub {
  plano: string;
  preco: string;
  periodo: string;
  diasRestantes: number;
  totalDias: number;
  dataRenovacao: string;
  estado: SubState;
}

function SubscriptionCard({ sub }: { sub: Sub }) {
  const pctUsado = Math.round(((sub.totalDias - sub.diasRestantes) / sub.totalDias) * 100);
  const urgente = sub.diasRestantes <= 7;
  const expirado = sub.estado === "expirado";

  const borderColor = expirado
    ? "border-destructive/40 bg-destructive/5"
    : urgente
    ? "border-amber-400/60 bg-amber-50/60 dark:bg-amber-950/20"
    : "border-border bg-card";

  const badgeColor = expirado
    ? "bg-destructive/10 text-destructive"
    : sub.estado === "ativo"
    ? "bg-success/10 text-success"
    : "bg-muted text-muted-foreground";

  const badgeLabel = expirado ? "Expirado" : sub.estado === "ativo" ? "Activo" : "Pendente";

  return (
    <Card className={`p-6 border-2 ${borderColor}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">

        {/* Left: plan info */}
        <div className="flex items-start gap-4">
          <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${
            expirado ? "bg-destructive/10 text-destructive" : "bg-primary-soft text-primary"
          }`}>
            <CreditCard className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-semibold text-base">Plano {sub.plano}</p>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${badgeColor}`}>
                {badgeLabel}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">
              {sub.preco} / {sub.periodo}
            </p>
          </div>
        </div>

        {/* Right: action */}
        <Button
          asChild
          size="sm"
          variant={expirado || urgente ? "default" : "outline"}
          className="gap-2 shrink-0"
        >
          <Link to="/configuracoes">
            <RefreshCw className="h-4 w-4" />
            {expirado ? "Reactivar plano" : "Renovar plano"}
          </Link>
        </Button>
      </div>

      {/* Progress bar */}
      <div className="mt-5 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5" />
            {expirado ? (
              "O teu plano expirou"
            ) : (
              <>
                <span className={`font-semibold ${urgente ? "text-amber-600" : "text-foreground"}`}>
                  {sub.diasRestantes} dias restantes
                </span>
              </>
            )}
          </span>
          <span className="text-xs text-muted-foreground">
            Renova em {sub.dataRenovacao}
          </span>
        </div>
        <Progress
          value={pctUsado}
          className={`h-2 ${urgente || expirado ? "[&>div]:bg-amber-500" : ""}`}
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Início do plano</span>
          <span>Fim: {sub.dataRenovacao}</span>
        </div>
      </div>

      {/* Urgency banner */}
      {urgente && !expirado && (
        <div className="mt-4 flex items-start gap-2.5 p-3 rounded-xl bg-amber-100/80 dark:bg-amber-900/30 border border-amber-300/60 text-amber-800 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <p className="text-xs font-medium">
            O teu plano expira em {sub.diasRestantes} dias. Renova agora para não perderes o acesso às aulas.
          </p>
        </div>
      )}

      {expirado && (
        <div className="mt-4 flex items-start gap-2.5 p-3 rounded-xl bg-destructive/8 border border-destructive/20">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-destructive" />
          <p className="text-xs font-medium text-destructive">
            O teu acesso está suspenso. Reactiva o plano para continuar as aulas.
          </p>
        </div>
      )}

      {!urgente && !expirado && (
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-success" />
          O teu acesso está activo e garante todas as funcionalidades do plano.
        </div>
      )}
    </Card>
  );
}

// ─── Shared sub-components ────────────────────────────────────────────────────

function StatCard({ icon: Icon, label, value, tint }: { icon: any; label: string; value: string; tint: "primary" | "accent" | "destructive" | "success" }) {
  const tints: Record<string, string> = {
    primary: "bg-primary-soft text-primary",
    accent: "bg-accent-soft text-accent-foreground",
    destructive: "bg-destructive/10 text-destructive",
    success: "bg-success/10 text-success",
  };
  return (
    <Card className="p-5">
      <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${tints[tint]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-xs text-muted-foreground mt-3">{label}</p>
      <p className="text-2xl font-bold mt-0.5">{value}</p>
    </Card>
  );
}

function Alert({ tint, icon: Icon, title, text }: { tint: "destructive" | "accent"; icon: any; title: string; text: string }) {
  const styles = tint === "destructive"
    ? "bg-destructive/8 text-foreground border-destructive/20"
    : "bg-accent-soft border-accent/30";
  const iconColor = tint === "destructive" ? "text-destructive" : "text-accent-foreground";
  return (
    <div className={`p-4 rounded-xl border ${styles}`}>
      <div className="flex items-start gap-3">
        <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} />
        <div>
          <p className="font-semibold text-sm">{title}</p>
          <p className="text-xs text-muted-foreground mt-1">{text}</p>
        </div>
      </div>
    </div>
  );
}
