import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Video } from "lucide-react";

export const Route = createFileRoute("/_app/comunidade")({
  component: Comunidade,
});

const members = [
  { name: "Marina (Prof.)", role: "Professora", initials: "MA" },
  { name: "João Silva", role: "Aluno", initials: "JS" },
  { name: "Ana Pereira", role: "Aluna", initials: "AP" },
  { name: "Carlos Mendes", role: "Aluno", initials: "CM" },
  { name: "Sofia Lima", role: "Aluna", initials: "SL" },
];

const initialMessages = {
  geral: [
    { author: "Ana", text: "Bom dia turma! Já fizeram a lição de hoje?", initials: "AP", mine: false },
    { author: "Carlos", text: "Acabei agora! Está bem desafiador 💪", initials: "CM", mine: false },
    { author: "Eu", text: "A última pergunta me pegou…", initials: "EU", mine: true },
  ],
  prof: [
    { author: "Prof. Marina", text: "Lembrem da aula ao vivo amanhã às 19h!", initials: "MA", mine: false },
  ],
};

function Comunidade() {
  const [tab, setTab] = useState<"geral" | "prof">("geral");
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");

  const send = () => {
    if (!draft.trim()) return;
    setMessages((m) => ({ ...m, [tab]: [...m[tab], { author: "Eu", text: draft, initials: "EU", mine: true }] }));
    setDraft("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Turma B · Intermediário</h1>
          <p className="mt-1 text-muted-foreground">Converse com sua turma e entre na sala de vídeo.</p>
        </div>
        <Button variant="accent"><Video className="h-4 w-4" /> Entrar na sala de vídeo</Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-0 overflow-hidden flex flex-col h-[560px]">
          <Tabs value={tab} onValueChange={(v) => setTab(v as any)} className="flex flex-col flex-1">
            <TabsList className="m-4 w-fit">
              <TabsTrigger value="geral">Chat geral</TabsTrigger>
              <TabsTrigger value="prof">Mensagens do professor</TabsTrigger>
            </TabsList>
            <TabsContent value={tab} className="flex-1 flex flex-col mt-0 px-4 pb-4 overflow-hidden">
              <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                {messages[tab].map((m, i) => (
                  <div key={i} className={`flex gap-3 ${m.mine ? "flex-row-reverse" : ""}`}>
                    <Avatar className="h-9 w-9 shrink-0"><AvatarFallback className="bg-primary-soft text-primary text-xs font-bold">{m.initials}</AvatarFallback></Avatar>
                    <div className={`max-w-[75%] ${m.mine ? "items-end" : "items-start"} flex flex-col`}>
                      <span className="text-xs text-muted-foreground mb-1">{m.author}</span>
                      <div className={`px-4 py-2 rounded-2xl text-sm ${m.mine ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-secondary rounded-bl-sm"}`}>
                        {m.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={(e) => { e.preventDefault(); send(); }} className="mt-4 flex gap-2">
                <Input placeholder="Escreva uma mensagem…" value={draft} onChange={(e) => setDraft(e.target.value)} />
                <Button type="submit" size="icon"><Send className="h-4 w-4" /></Button>
              </form>
            </TabsContent>
          </Tabs>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold">Membros · {members.length}</h3>
          <div className="mt-4 space-y-3">
            {members.map((m) => (
              <div key={m.name} className="flex items-center gap-3">
                <Avatar className="h-9 w-9"><AvatarFallback className="bg-accent-soft text-accent-foreground text-xs font-bold">{m.initials}</AvatarFallback></Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.role}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
