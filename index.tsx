import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Camera, ClipboardCheck, Cloud, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/app/Logo";
import { PlansGrid } from "@/components/app/PlansGrid";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Corretor de Gabarito — gabaritos corrigidos em segundos" },
      { name: "description", content: "Defina o gabarito, fotografe as respostas e a IA corrige com dupla verificação. Histórico salvo em nuvem." },
      { property: "og:title", content: "Corretor de Gabarito — gabaritos corrigidos em segundos" },
      { property: "og:description", content: "Defina o gabarito, fotografe as respostas e a IA corrige com dupla verificação." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <Logo />
        <Button asChild variant="outline"><Link to="/auth">Entrar</Link></Button>
      </header>

      <section className="paper-lines border-y bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <p className="font-medium text-pen">Para professores</p>
            <h1 className="mt-3 font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Gabaritos corrigidos <span className="text-pen underline decoration-wavy decoration-2 underline-offset-8">em segundos</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Defina o gabarito, fotografe as respostas e a IA corrige com dupla verificação.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to="/auth">Começar agora</Link></Button>
              <Button asChild size="lg" variant="outline"><a href="#planos">Ver planos</a></Button>
            </div>
          </div>
          <div className="rotate-1 rounded-2xl border bg-background p-6 shadow-xl">
            <p className="font-display font-semibold">Prova de Ciências — 7º A</p>
            <div className="mt-4 grid grid-cols-5 gap-2 text-sm">
              {["A", "C", "B", "D", "E", "B", "A", "C", "D", "B"].map((a, i) => (
                <div key={i} className={`rounded-lg border px-2 py-1.5 text-center ${i === 3 || i === 7 ? "border-pen text-pen line-through" : "border-success text-success"}`}>
                  {i + 1}. {a}
                </div>
              ))}
            </div>
            <p className="mt-5 font-display text-3xl font-extrabold text-pen">8,0 / 10</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-4">
        {[
          { icon: ClipboardCheck, t: "Gabarito e pontos", d: "Preencha as respostas certas e quanto vale cada questão." },
          { icon: Camera, t: "Tirar ou enviar foto", d: "Use a câmera do celular ou envie uma foto da folha." },
          { icon: ShieldCheck, t: "Dupla verificação", d: "A IA lê duas vezes e confere as divergências." },
          { icon: Cloud, t: "Histórico na nuvem", d: "Todas as correções ficam salvas na sua conta." },
        ].map(({ icon: I, t, d }) => (
          <div key={t} className="rounded-2xl border bg-card p-5">
            <I className="h-6 w-6 text-primary" />
            <h3 className="mt-3 font-display font-semibold">{t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section id="planos" className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="font-display text-3xl font-extrabold">Planos de assinatura</h2>
        <p className="mt-2 text-muted-foreground">Pagamento por Pix. Sua conta é liberada assim que o pagamento é confirmado.</p>
        <div className="mt-8"><PlansGrid onChoose={() => navigate({ to: "/auth" })} /></div>
      </section>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">© Corretor de Gabarito</footer>
    </div>
  );
}
