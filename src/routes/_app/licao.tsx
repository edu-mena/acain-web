import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X, ArrowLeft, Play } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/_app/licao")({
  component: Licao,
});

const correctAnswer = "Obrigado";
const options = ["Olá", "Obrigado", "Por favor", "Desculpa"];

function Licao() {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [playing, setPlaying] = useState(false);

  const isCorrect = selected === correctAnswer;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/trilha" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Voltar à trilha
        </Link>
        <span className="text-xs text-muted-foreground">Lição 3 de 10</span>
      </div>

      <Progress value={30} />

      {/* Video player */}
      <Card className="overflow-hidden p-0 bg-foreground">
        <div className="aspect-video relative flex items-center justify-center bg-gradient-to-br from-primary to-[oklch(0.3_0.12_270)]">
          {!playing ? (
            <button
              onClick={() => setPlaying(true)}
              className="h-20 w-20 rounded-full bg-accent text-accent-foreground flex items-center justify-center shadow-yellow hover:scale-105 transition-transform"
              aria-label="Reproduzir vídeo"
            >
              <Play className="h-8 w-8 ml-1" fill="currentColor" />
            </button>
          ) : (
            <div className="text-white/70 text-sm">▶ Reproduzindo demonstração de sinal…</div>
          )}
          <span className="absolute top-4 left-4 text-xs font-medium bg-black/40 text-white px-2 py-1 rounded backdrop-blur">
            Vídeo · 0:08
          </span>
        </div>
      </Card>

      {/* Question */}
      <div>
        <h1 className="text-2xl font-bold">Qual palavra foi demonstrada?</h1>
        <p className="text-sm text-muted-foreground mt-1">Escolha a opção correta.</p>

        <div className="mt-5 grid sm:grid-cols-2 gap-3">
          {options.map((opt) => {
            const isSelected = selected === opt;
            const showCorrect = submitted && opt === correctAnswer;
            const showWrong = submitted && isSelected && opt !== correctAnswer;
            return (
              <button
                key={opt}
                disabled={submitted}
                onClick={() => setSelected(opt)}
                className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${
                  showCorrect
                    ? "border-success bg-success/10 text-success"
                    : showWrong
                    ? "border-destructive bg-destructive/10 text-destructive"
                    : isSelected
                    ? "border-primary bg-primary-soft"
                    : "border-border hover:border-primary/50 bg-card"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback */}
      {submitted && (
        <Card className={`p-5 border-0 ${isCorrect ? "bg-success/10" : "bg-destructive/10"}`}>
          <div className="flex items-start gap-3">
            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${isCorrect ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"}`}>
              {isCorrect ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
            </div>
            <div>
              <p className="font-semibold">{isCorrect ? "Correto!" : "Quase!"}</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                {isCorrect ? "Você ganhou +10 XP." : `A palavra correta era "${correctAnswer}".`}
              </p>
            </div>
          </div>
        </Card>
      )}

      <div className="flex justify-end">
        {!submitted ? (
          <Button size="lg" disabled={!selected} onClick={() => setSubmitted(true)}>
            Confirmar
          </Button>
        ) : (
          <Button size="lg" variant="accent" onClick={() => { setSubmitted(false); setSelected(null); setPlaying(false); }}>
            Próximo
          </Button>
        )}
      </div>
    </div>
  );
}
