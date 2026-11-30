import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Button } from "@/components/ui/button";
import { HEALTH_AREAS, findHealthArea } from "@/lib/health-areas";

export const Route = createFileRoute("/informacoes")({
  validateSearch: (search: Record<string, unknown>): { area?: string } => typeof search["area"] === "string" && findHealthArea(search["area"]) ? { area: search["area"] } : {},
  head: () => ({
    meta: [
      { title: "Informações de saúde — Portal de Saúde de Itaqui" },
      { name: "description", content: "Orientações sobre doenças, prevenção e cuidados." },
      { property: "og:title", content: "Informações de saúde — Portal de Saúde de Itaqui" },
      { property: "og:description", content: "Orientações sobre doenças, prevenção e cuidados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareAreasPage,
});

function CareAreasPage() {
  const search = Route.useSearch();
  const area = findHealthArea(search.area ?? "mulher") ?? HEALTH_AREAS[0];
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 lg:px-8">
        <Button asChild variant="ghost" size="sm"><Link to="/"><ArrowLeft /> Início</Link></Button>
        <p className="eyebrow mt-8 text-teal">Informações de saúde</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Áreas de cuidado</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_1fr]">
          <nav aria-label="Áreas de cuidado" className="grid content-start gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {HEALTH_AREAS.map((item) => (
              <Button asChild key={item.id} variant={item.id === area.id ? "secondary" : "ghost"} className="h-auto min-h-12 justify-start whitespace-normal rounded-lg py-3">
                <Link to="/informacoes" search={{ area: item.id }} aria-current={item.id === area.id ? "page" : undefined}><item.icon />{item.title}</Link>
              </Button>
            ))}
          </nav>
          <section className="min-w-0 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <area.icon className="size-10 text-teal" />
            <h2 className="mt-4 text-2xl font-bold">{area.title}</h2>
            <p className="mt-2 text-muted-foreground">{area.description}</p>
            <h3 className="mt-8 text-lg font-semibold">Protocolos e linhas de cuidado</h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {area.topics.map((topic) => <li key={topic} className="flex items-center gap-3 py-5"><FileText className="size-5 shrink-0 text-muted-foreground" /><span className="font-semibold">{topic}</span></li>)}
            </ul>
            <p className="mt-5 text-sm text-muted-foreground">Protocolos oficiais aguardando disponibilização pelo município.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
