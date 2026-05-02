import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video, Calendar as CalIcon } from "lucide-react";

export const Route = createFileRoute("/_app/aulas")({
  component: Aulas,
});

const week = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

const classes = [
  { day: 1, date: "Ter, 5 mai", time: "19:00", title: "Conversação básica", teacher: "Prof. Marina", live: true },
  { day: 3, date: "Qui, 7 mai", time: "20:30", title: "Verbos comuns", teacher: "Prof. André", live: false },
  { day: 5, date: "Sáb, 9 mai", time: "10:00", title: "Prática livre", teacher: "Prof. Marina", live: false },
];

function Aulas() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Aulas ao vivo</h1>
        <p className="mt-1 text-muted-foreground">Encontros semanais com seus professores.</p>
      </div>

      {/* Week strip */}
      <Card className="p-4">
        <div className="grid grid-cols-7 gap-2">
          {week.map((d, i) => {
            const has = classes.some((c) => c.day === i);
            const isToday = i === 1;
            return (
              <div key={d} className={`flex flex-col items-center py-3 rounded-xl ${isToday ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
                <span className="text-xs uppercase opacity-80">{d}</span>
                <span className="text-lg font-bold mt-1">{4 + i}</span>
                {has && <span className={`mt-1 h-1.5 w-1.5 rounded-full ${isToday ? "bg-accent" : "bg-primary"}`} />}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Classes list */}
      <div className="space-y-4">
        {classes.map((c, i) => (
          <Card key={i} className="p-5 flex flex-wrap items-center gap-5">
            <div className="h-14 w-14 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
              <CalIcon className="h-6 w-6" />
            </div>
            <div className="flex-1 min-w-[200px]">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{c.title}</h3>
                {c.live && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-destructive text-destructive-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" /> AO VIVO
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-0.5">{c.date} · {c.time} · {c.teacher}</p>
            </div>
            <Button variant={c.live ? "accent" : "outline"}>
              <Video className="h-4 w-4" /> {c.live ? "Entrar agora" : "Adicionar"}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
