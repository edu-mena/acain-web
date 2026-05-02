import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Lock, Check, Play } from "lucide-react";

export const Route = createFileRoute("/_app/trilha")({
  component: Trilha,
});

const levels = [
  {
    name: "Iniciante",
    desc: "Alfabeto, cumprimentos e primeiras palavras",
    modules: [
      { title: "Alfabeto manual", lessons: 8, done: 8 },
      { title: "Cumprimentos", lessons: 6, done: 6 },
      { title: "Família e pessoas", lessons: 7, done: 7 },
    ],
  },
  {
    name: "Intermediário",
    desc: "Frases, conversação e gramática",
    modules: [
      { title: "Frases do dia a dia", lessons: 10, done: 7 },
      { title: "Verbos comuns", lessons: 8, done: 3 },
      { title: "Tempos verbais", lessons: 6, done: 0 },
    ],
  },
  {
    name: "Avançado",
    desc: "Fluência, expressões e cultura",
    locked: true,
    modules: [
      { title: "Expressões idiomáticas", lessons: 9, done: 0 },
      { title: "Cultura surda", lessons: 5, done: 0 },
    ],
  },
];

function Trilha() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Trilha de aprendizado</h1>
        <p className="mt-1 text-muted-foreground">Avance no seu ritmo, módulo por módulo.</p>
      </div>

      {levels.map((level) => (
        <section key={level.name} className="space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold">{level.name}</h2>
            {level.locked && (
              <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                <Lock className="h-3 w-3" /> Bloqueado
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground -mt-3">{level.desc}</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {level.modules.map((m, i) => {
              const completed = m.done === m.lessons;
              const locked = level.locked || (i > 0 && level.modules[i - 1].done < level.modules[i - 1].lessons);
              const pct = Math.round((m.done / m.lessons) * 100);
              return (
                <Card key={m.title} className={`p-5 relative overflow-hidden ${locked ? "opacity-60" : "hover:shadow-soft transition-shadow"}`}>
                  <div className="flex items-start justify-between">
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${
                      completed ? "bg-success/15 text-success" : locked ? "bg-muted text-muted-foreground" : "bg-primary-soft text-primary"
                    }`}>
                      {locked ? <Lock className="h-5 w-5" /> : completed ? <Check className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </div>
                    <span className="text-xs text-muted-foreground">{m.done}/{m.lessons}</span>
                  </div>
                  <h3 className="mt-4 font-semibold">{m.title}</h3>
                  <div className="mt-4 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  {!locked && (
                    <Link to="/licao" className="absolute inset-0" aria-label={`Abrir ${m.title}`} />
                  )}
                </Card>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
