import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { LogOut } from "lucide-react";

export const Route = createFileRoute("/_app/configuracoes")({
  component: Configuracoes,
});

function Configuracoes() {
  const navigate = useNavigate();
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold">Configurações</h1>
        <p className="mt-1 text-muted-foreground">Gere a sua conta e preferências.</p>
      </div>

      <Card className="p-6 space-y-5">
        <h2 className="font-semibold">Perfil</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2"><Label>Nome</Label><Input defaultValue="João Silva" /></div>
          <div className="space-y-2"><Label>E-mail</Label><Input type="email" defaultValue="joao@email.com" /></div>
        </div>
        <Button variant="outline">Guardar alterações</Button>
      </Card>

      <Card className="p-6 space-y-5">
        <h2 className="font-semibold">Palavra-passe</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2"><Label>Atual</Label><Input type="password" /></div>
          <div className="space-y-2"><Label>Nova</Label><Input type="password" /></div>
        </div>
        <Button variant="outline">Alterar palavra-passe</Button>
      </Card>

      <Card className="p-6 space-y-4">
        <h2 className="font-semibold">Notificações</h2>
        {[
          { label: "Lembretes de aulas ao vivo", on: true },
          { label: "Novas lições disponíveis", on: true },
          { label: "Mensagens da turma", on: false },
          { label: "Resumo semanal por e-mail", on: true },
        ].map((n) => (
          <div key={n.label} className="flex items-center justify-between">
            <span className="text-sm">{n.label}</span>
            <Switch defaultChecked={n.on} />
          </div>
        ))}
      </Card>

      <Card className="p-6 flex items-center justify-between">
        <div>
          <h2 className="font-semibold">Terminar sessão</h2>
          <p className="text-sm text-muted-foreground mt-1">Vais sair da tua conta.</p>
        </div>
        <Button variant="destructive" onClick={() => navigate({ to: "/" })}>
          <LogOut className="h-4 w-4" /> Sair
        </Button>
      </Card>
    </div>
  );
}
