import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AcainLogo } from "@/components/AcainLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    mode: (search.mode as Mode) === "signup" ? "signup" : "login",
  }),
  component: AuthPage,
});

// ─── Types ───────────────────────────────────────────────────────────────────

type Mode = "login" | "signup";

interface SignupData {
  nome: string;
  telefone: string;
  email: string;
  senha: string;
  provincia: string;
  cidade: string;
  motivacao: string;
  nivel: string;
  plano: string;
}

const EMPTY_SIGNUP: SignupData = {
  nome: "", telefone: "", email: "", senha: "",
  provincia: "", cidade: "", motivacao: "", nivel: "", plano: "",
};

// ─── Constants ───────────────────────────────────────────────────────────────

const PROVINCIAS = [
  "Bengo", "Benguela", "Bié", "Cabinda", "Cuando Cubango",
  "Cuanza Norte", "Cuanza Sul", "Cunene", "Huambo", "Huíla",
  "Luanda", "Lunda Norte", "Lunda Sul", "Malanje", "Moxico",
  "Namibe", "Uíge", "Zaire",
];

const MOTIVACOES = [
  { value: "familiar_surdo", label: "Tenho um familiar surdo", icon: "👨‍👩‍👧" },
  { value: "interprete", label: "Quero ser intérprete profissional", icon: "🎓" },
  { value: "trabalho", label: "Trabalho com pessoas surdas", icon: "💼" },
  { value: "comunicar", label: "Quero comunicar com mais pessoas", icon: "🤝" },
  { value: "curiosidade", label: "Curiosidade pessoal", icon: "✨" },
  { value: "outro", label: "Outro motivo", icon: "💬" },
];

const NIVEIS = [
  { value: "zero", label: "Nunca pratiquei", desc: "Começo do zero" },
  { value: "basico", label: "Sei algumas palavras", desc: "Reconheço sinais básicos" },
  { value: "intermediario", label: "Sei frases simples", desc: "Consigo me comunicar um pouco" },
  { value: "avancado", label: "Tenho experiência", desc: "Pratico com regularidade" },
];

const PLANOS = [
  {
    value: "mensal",
    name: "Mensal",
    price: "20.000 Kzs",
    period: "por mês",
    duration: "Compromisso de 1 mês",
    badge: null,
    perks: ["Acesso a toda a trilha", "1 aula ao vivo por semana", "Chat da turma"],
  },
  {
    value: "semestral",
    name: "Semestral",
    price: "15.000 Kzs",
    period: "por mês · 6 meses",
    duration: "Compromisso de 6 meses",
    badge: "Mais escolhido",
    perks: ["Tudo do plano Mensal", "Aulas ao vivo ilimitadas", "Mentoria individual mensal", "Certificado por nível"],
  },
];

const STEPS = [
  { n: 1, label: "Dados pessoais" },
  { n: 2, label: "Acesso" },
  { n: 3, label: "Localização" },
  { n: 4, label: "Perfil" },
  { n: 5, label: "Plano" },
];

// ─── Left panel content per step ─────────────────────────────────────────────

const PANEL_CONTENT = [
  { title: "Sua jornada começa aqui.", body: "Diz-nos um pouco sobre ti para personalizarmos a tua experiência." },
  { title: "Quase lá!", body: "Cria as tuas credenciais de acesso para entrar sempre que quiseres." },
  { title: "Onde estás?", body: "Sabendo a tua localização podemos conectar-te a turmas e eventos perto de ti." },
  { title: "Vamos conhecer-te melhor.", body: "Isso ajuda-nos a escolher as melhores aulas e o ritmo certo para o teu nível." },
  { title: "Escolhe o teu plano.", body: "Começa com 7 dias grátis. Cancela quando quiseres, sem complicações." },
];

// ─── Main component ───────────────────────────────────────────────────────────

function AuthPage() {
  const { mode: initialMode } = Route.useSearch();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [step, setStep] = useState(1);
  const [data, setData] = useState<SignupData>(EMPTY_SIGNUP);
  const navigate = useNavigate();

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    navigate({ to: "/dashboard" });
  }

  function handleNext() {
    if (step < 5) setStep((s) => s + 1);
    else navigate({ to: "/dashboard" });
  }

  function handleBack() {
    if (step > 1) setStep((s) => s - 1);
  }

  function switchToSignup() {
    setMode("signup");
    setStep(1);
    setData(EMPTY_SIGNUP);
  }

  function switchToLogin() {
    setMode("login");
  }

  const panel = mode === "signup"
    ? PANEL_CONTENT[step - 1]
    : { title: "Bem-vindo de volta.", body: "Mais de mil alunos aprendendo com professores reais." };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left panel */}
      <div className="hidden lg:flex bg-gradient-hero text-white p-12 flex-col justify-between">
        <AcainLogo variant="light" />
        <div>
          {mode === "signup" && (
            <div className="mb-8">
              <img src="/Illustractive 1.png" alt="" className="w-64 rounded-2xl shadow-xl opacity-90" />
            </div>
          )}
          <h2 className="text-4xl font-bold leading-tight">{panel.title}</h2>
          <p className="mt-4 text-white/80">{panel.body}</p>
        </div>
        <p className="text-sm text-white/60">© Academia do Intérprete 2026</p>
      </div>

      {/* Right panel */}
      <div className="flex items-start justify-center p-6 sm:p-12 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          <div className="lg:hidden mb-8"><AcainLogo /></div>

          {mode === "login" ? (
            <LoginForm onSubmit={handleLogin} onSwitch={switchToSignup} />
          ) : (
            <SignupFlow
              step={step}
              data={data}
              onChange={(patch) => setData((d) => ({ ...d, ...patch }))}
              onNext={handleNext}
              onBack={handleBack}
              onSwitchToLogin={switchToLogin}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Login form ───────────────────────────────────────────────────────────────

function LoginForm({ onSubmit, onSwitch }: { onSubmit: (e: React.FormEvent) => void; onSwitch: () => void }) {
  return (
    <>
      <h1 className="text-3xl font-bold">Bem-vindo de volta</h1>
      <p className="mt-2 text-sm text-muted-foreground">Entre para continuar a aprender.</p>
      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" placeholder="voce@email.com" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Palavra-passe</Label>
          <Input id="password" type="password" placeholder="••••••••" required />
        </div>
        <Button type="submit" className="w-full" size="lg">Entrar</Button>
      </form>
      <p className="mt-6 text-sm text-center text-muted-foreground">
        Não tem conta?{" "}
        <button onClick={onSwitch} className="text-primary font-semibold hover:underline">Criar conta</button>
      </p>
      <Link to="/" className="mt-4 block text-center text-xs text-muted-foreground hover:text-foreground">← Voltar ao site</Link>
    </>
  );
}

// ─── Signup multi-step flow ───────────────────────────────────────────────────

function SignupFlow({
  step, data, onChange, onNext, onBack, onSwitchToLogin,
}: {
  step: number;
  data: SignupData;
  onChange: (patch: Partial<SignupData>) => void;
  onNext: () => void;
  onBack: () => void;
  onSwitchToLogin: () => void;
}) {
  const isLast = step === 5;

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Criar conta</h1>
          <p className="mt-1 text-sm text-muted-foreground">Passo {step} de 5 — {STEPS[step - 1].label}</p>
        </div>
        <span className="text-xs font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full">{step}/5</span>
      </div>

      {/* Progress bar */}
      <div className="flex gap-1.5 mb-8">
        {STEPS.map((s) => (
          <div
            key={s.n}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${s.n <= step ? "bg-primary" : "bg-muted"}`}
          />
        ))}
      </div>

      {step === 1 && <Step1 data={data} onChange={onChange} />}
      {step === 2 && <Step2 data={data} onChange={onChange} />}
      {step === 3 && <Step3 data={data} onChange={onChange} />}
      {step === 4 && <Step4 data={data} onChange={onChange} />}
      {step === 5 && <Step5 data={data} onChange={onChange} />}

      <div className={`mt-8 flex gap-3 ${step > 1 ? "justify-between" : "justify-end"}`}>
        {step > 1 && (
          <Button type="button" variant="outline" onClick={onBack} className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Voltar
          </Button>
        )}
        <Button type="button" onClick={onNext} className="gap-2 flex-1 sm:flex-none sm:min-w-44">
          {isLast ? (
            <><Check className="h-4 w-4" /> Criar conta e começar</>
          ) : (
            <>Próximo <ArrowRight className="h-4 w-4" /></>
          )}
        </Button>
      </div>

      <p className="mt-6 text-sm text-center text-muted-foreground">
        Já tem conta?{" "}
        <button onClick={onSwitchToLogin} className="text-primary font-semibold hover:underline">Entrar</button>
      </p>
      <Link to="/" className="mt-3 block text-center text-xs text-muted-foreground hover:text-foreground">← Voltar ao site</Link>
    </>
  );
}

// ─── Step 1 — Dados pessoais ──────────────────────────────────────────────────

function Step1({ data, onChange }: { data: SignupData; onChange: (p: Partial<SignupData>) => void }) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="nome">Nome completo</Label>
        <Input
          id="nome"
          placeholder="Ex: Maria João da Silva"
          value={data.nome}
          onChange={(e) => onChange({ nome: e.target.value })}
          autoFocus
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="telefone">Número de telefone</Label>
        <div className="flex gap-2">
          <span className="flex items-center px-3 rounded-md border border-input bg-muted text-sm text-muted-foreground select-none">
            🇦🇴 +244
          </span>
          <Input
            id="telefone"
            type="tel"
            placeholder="9XX XXX XXX"
            value={data.telefone}
            onChange={(e) => onChange({ telefone: e.target.value })}
            className="flex-1"
          />
        </div>
        <p className="text-xs text-muted-foreground">Usado para confirmar a tua conta e enviar lembretes de aulas.</p>
      </div>
    </div>
  );
}

// ─── Step 2 — Acesso ──────────────────────────────────────────────────────────

function Step2({ data, onChange }: { data: SignupData; onChange: (p: Partial<SignupData>) => void }) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="email">E-mail</Label>
        <Input
          id="email"
          type="email"
          placeholder="voce@email.com"
          value={data.email}
          onChange={(e) => onChange({ email: e.target.value })}
          autoFocus
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="senha">Palavra-passe</Label>
        <Input
          id="senha"
          type="password"
          placeholder="Mínimo 8 caracteres"
          value={data.senha}
          onChange={(e) => onChange({ senha: e.target.value })}
        />
        <p className="text-xs text-muted-foreground">Use letras, números e símbolos para maior segurança.</p>
      </div>
    </div>
  );
}

// ─── Step 3 — Localização ─────────────────────────────────────────────────────

function Step3({ data, onChange }: { data: SignupData; onChange: (p: Partial<SignupData>) => void }) {
  return (
    <div className="space-y-5">
      <p className="text-sm text-muted-foreground -mt-2">
        Onde moras em Angola? Isso ajuda-nos a conectar-te a turmas e eventos na tua região.
      </p>
      <div className="space-y-2">
        <Label>Província</Label>
        <Select value={data.provincia} onValueChange={(v) => onChange({ provincia: v })}>
          <SelectTrigger>
            <SelectValue placeholder="Seleciona a tua província" />
          </SelectTrigger>
          <SelectContent>
            {PROVINCIAS.map((p) => (
              <SelectItem key={p} value={p.toLowerCase()}>{p}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="cidade">Município / Cidade</Label>
        <Input
          id="cidade"
          placeholder="Ex: Viana, Cazenga, Lubango…"
          value={data.cidade}
          onChange={(e) => onChange({ cidade: e.target.value })}
        />
      </div>
    </div>
  );
}

// ─── Step 4 — Perfil ──────────────────────────────────────────────────────────

function Step4({ data, onChange }: { data: SignupData; onChange: (p: Partial<SignupData>) => void }) {
  return (
    <div className="space-y-7">
      <div className="space-y-3">
        <Label>Por que queres aprender linguagem de sinais?</Label>
        <div className="grid grid-cols-1 gap-2">
          {MOTIVACOES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => onChange({ motivacao: m.value })}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left text-sm transition-all ${
                data.motivacao === m.value
                  ? "border-primary bg-primary/5 text-foreground font-medium"
                  : "border-border hover:border-primary/40 hover:bg-muted/50 text-muted-foreground"
              }`}
            >
              <span className="text-lg leading-none">{m.icon}</span>
              <span className="flex-1">{m.label}</span>
              {data.motivacao === m.value && (
                <div className="h-5 w-5 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <Label>Quanto achas que já sabes de linguagem de sinais?</Label>
        <div className="grid grid-cols-1 gap-2">
          {NIVEIS.map((n) => (
            <button
              key={n.value}
              type="button"
              onClick={() => onChange({ nivel: n.value })}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl border text-left transition-all ${
                data.nivel === n.value
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/40 hover:bg-muted/50"
              }`}
            >
              <div className="flex-1">
                <p className={`text-sm font-medium ${data.nivel === n.value ? "text-foreground" : "text-foreground/80"}`}>{n.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{n.desc}</p>
              </div>
              <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                data.nivel === n.value ? "border-primary bg-primary" : "border-border"
              }`}>
                {data.nivel === n.value && <Check className="h-3 w-3 text-primary-foreground" />}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Step 5 — Escolha do plano ────────────────────────────────────────────────

function Step5({ data, onChange }: { data: SignupData; onChange: (p: Partial<SignupData>) => void }) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground -mt-2">
        Tens <span className="font-semibold text-foreground">7 dias grátis</span> para experimentar. Só pagas depois de decidires continuar.
      </p>

      {PLANOS.map((plano) => {
        const selected = data.plano === plano.value;
        return (
          <button
            key={plano.value}
            type="button"
            onClick={() => onChange({ plano: plano.value })}
            className={`relative w-full text-left rounded-2xl border-2 p-5 transition-all ${
              selected
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border hover:border-primary/40 hover:bg-muted/30"
            }`}
          >
            {plano.badge && (
              <span className="absolute -top-2.5 left-4 bg-accent text-accent-foreground text-[11px] font-bold px-3 py-0.5 rounded-full">
                {plano.badge}
              </span>
            )}

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-base">{plano.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{plano.duration}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-lg leading-none">{plano.price}</p>
                <p className="text-xs text-muted-foreground mt-1">{plano.period}</p>
              </div>
            </div>

            <ul className="mt-4 space-y-1.5">
              {plano.perks.map((p) => (
                <li key={p} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className={`h-3.5 w-3.5 shrink-0 ${selected ? "text-primary" : "text-muted-foreground"}`} />
                  {p}
                </li>
              ))}
            </ul>

            {selected && (
              <div className="absolute top-4 right-4 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                <Check className="h-3 w-3 text-primary-foreground" />
              </div>
            )}
          </button>
        );
      })}

      <p className="text-center text-xs text-muted-foreground pt-1">
        Sem necessidade de cartão agora · Cancela quando quiseres
      </p>
    </div>
  );
}
