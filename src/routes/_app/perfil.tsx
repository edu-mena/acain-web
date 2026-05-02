import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Clock, Target, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/_app/perfil")({
  component: Perfil,
});

function Perfil() {
  return (
    <div className="space-y-8">
      <Card className="p-6 lg:p-8 bg-gradient-brand text-primary-foreground border-0">
        <div className="flex items-center gap-5 flex-wrap">
          <Avatar className="h-20 w-20 ring-4 ring-white/30">
            <AvatarFallback className="bg-accent text-accent-foreground text-2xl font-bold">JS</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-[200px]">
            <h1 className="text-2xl font-bold">João Silva</h1>
            <p className="text-white/80 text-sm">Aluno · Turma B · Intermediário</p>
            <div className="mt-3 inline-flex items-center gap-2 bg-white/15 px-3 py-1 rounded-full text-sm">
              <Trophy className="h-4 w-4 text-accent" /> Nível 3 · 1.420 XP
            </div>
          </div>
        </div>
      </Card>

      <div className="grid sm:grid-cols-3 gap-4">
        <Stat icon={Clock} label="Tempo de estudo" value="14h 32min" />
        <Stat icon={Target} label="Taxa de acerto" value="87%" />
        <Stat icon={TrendingUp} label="Lições/semana" value="12" />
      </div>

      <Card className="p-6">
        <h2 className="font-semibold text-lg">Histórico de progresso</h2>
        <div className="mt-5 space-y-3">
          {[
            { week: "Esta semana", lessons: 12, xp: 240 },
            { week: "Semana passada", lessons: 9, xp: 180 },
            { week: "2 semanas atrás", lessons: 14, xp: 280 },
            { week: "3 semanas atrás", lessons: 7, xp: 140 },
          ].map((h) => (
            <div key={h.week} className="flex items-center justify-between p-3 rounded-xl bg-secondary/60">
              <div>
                <p className="font-medium text-sm">{h.week}</p>
                <p className="text-xs text-muted-foreground">{h.lessons} lições concluídas</p>
              </div>
              <span className="text-sm font-bold text-primary">+{h.xp} XP</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-semibold text-lg">Conquistas</h2>
        <div className="mt-5 grid grid-cols-3 sm:grid-cols-6 gap-4">
          {["Primeiro sinal", "Streak 7d", "100 XP", "Aula ao vivo", "Módulo I", "Top da turma"].map((b, i) => (
            <div key={b} className="flex flex-col items-center text-center">
              <div className={`h-14 w-14 rounded-2xl flex items-center justify-center text-xl ${i < 4 ? "bg-accent text-accent-foreground shadow-yellow" : "bg-muted text-muted-foreground"}`}>
                {i < 4 ? "🏆" : "🔒"}
              </div>
              <p className="text-[11px] mt-2 leading-tight">{b}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <Card className="p-5">
      <Icon className="h-5 w-5 text-primary" />
      <p className="text-xs text-muted-foreground mt-3">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </Card>
  );
}
