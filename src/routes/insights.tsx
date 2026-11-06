import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, FileText } from "lucide-react";
import { publicationCategories, publications, type PublicationCategory } from "@/lib/flagships";

const TITLE = "Insights & Publications — EquiRise Development Consulting";
const DESC =
  "Research and policy briefs, reports, summit reports, Women Contribution Index publications and institutional perspectives on leadership, gender equality and development from EquiRise.";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const [active, setActive] = useState<PublicationCategory | "All">("All");
  const list = active === "All" ? publications : publications.filter((p) => p.category === active);

  return (
    <>
      <section className="bg-stone/40 pb-14 pt-20 md:pt-28">
        <div className="container-x">
          <p className="eyebrow">Insights &amp; Publications</p>
          <h1 className="mt-4 max-w-4xl display-xl">Knowledge that informs leadership and development.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Research, reports and institutional perspectives on leadership, governance, gender equality and sustainable
            development — from our consulting practice and our flagship platforms.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {publicationCategories.map((c) => {
              const count = publications.filter((p) => p.category === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActive(active === c ? "All" : c)}
                  aria-pressed={active === c}
                  className={`flex items-center justify-between rounded-2xl border p-5 text-left transition ${
                    active === c ? "border-green bg-green text-white" : "border-border bg-card hover:border-green/50"
                  }`}
                >
                  <span className="font-semibold">{c}</span>
                  <span className={`text-sm ${active === c ? "text-white/80" : "text-muted-foreground"}`}>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-12 flex items-center justify-between">
            <h2 className="text-2xl font-bold">{active === "All" ? "All publications" : active}</h2>
            {active !== "All" ? (
              <button type="button" onClick={() => setActive("All")} className="text-sm font-semibold text-green hover:underline">
                Show all
              </button>
            ) : null}
          </div>

          <ul className="mt-6 divide-y divide-border border-y border-border">
            {list.map((p) => (
              <li key={p.title} className="grid gap-3 py-6 md:grid-cols-12 md:items-center">
                <div className="flex gap-4 md:col-span-9">
                  <FileText className="mt-1 h-5 w-5 shrink-0 text-green" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      {p.category}
                      {p.date
                        ? ` · ${new Date(p.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}`
                        : ""}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold leading-snug">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.summary}</p>
                  </div>
                </div>
                <div className="md:col-span-3 md:text-right">
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-green px-4 py-2 text-sm font-semibold text-white hover:bg-green-dark"
                    >
                      {p.format === "PDF" ? "Download PDF" : "Read"} <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="inline-flex rounded-full bg-stone px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Forthcoming
                    </span>
                  )}
                </div>
              </li>
            ))}
            {list.length === 0 ? (
              <li className="py-10 text-center text-muted-foreground">Publications in this category will appear here.</li>
            ) : null}
          </ul>
        </div>
      </section>

      <section className="bg-green-dark py-16 text-ivory">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-ivory">Commission research or a policy brief</h2>
            <p className="mt-2 text-ivory/75">We work with institutions on research, assessments and knowledge products.</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-bold text-green-dark"
          >
            Contact us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
