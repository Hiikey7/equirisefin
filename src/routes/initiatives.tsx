import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Megaphone } from "lucide-react";
import { events, serviceAreas } from "@/lib/content";
import { announcements, engagements } from "@/lib/flagships";
import { FlagshipCards } from "@/components/FlagshipVisuals";
import { EventCard } from "@/components/EventCard";

const TITLE = "Our Initiatives — Flagship Platforms & Programmes | EquiRise";
const DESC =
  "EquiRise flagship platforms — Her Contribution and the Global Women Leadership Summit — alongside our development programmes, institutional engagements and upcoming announcements.";

export const Route = createFileRoute("/initiatives")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: InitiativesPage,
});

const sections = [
  { id: "flagship", label: "Flagship platforms" },
  { id: "programmes", label: "Programmes & initiatives" },
  { id: "engagements", label: "Institutional engagements" },
  { id: "announcements", label: "Upcoming & announcements" },
];

function InitiativesPage() {
  const programmes = events.filter((e) => e.category === "programme");
  const institutional = events.filter((e) => e.category === "engagement");

  return (
    <>
      <section className="bg-stone/40 pb-14 pt-20 md:pt-28">
        <div className="container-x">
          <p className="eyebrow">Our Initiatives</p>
          <h1 className="mt-4 max-w-4xl display-xl">Platforms and programmes that put our mission into practice.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Alongside our consulting work, EquiRise convenes two annual flagship platforms and delivers development
            programmes and institutional engagements that advance leadership, gender equality and sustainable development.
          </p>
          <nav className="mt-10 flex flex-wrap gap-2" aria-label="On this page">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full border border-green/20 bg-white px-4 py-2 text-sm font-semibold text-green-dark hover:border-green"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section id="flagship" className="scroll-mt-32 py-16 md:py-24">
        <div className="container-x">
          <SectionHead
            n="01"
            title="Flagship annual platforms"
            body="Two distinctive annual platforms, each with its own identity, convened by EquiRise."
          />
          <div className="mt-10">
            <FlagshipCards />
          </div>
        </div>
      </section>

      <section id="programmes" className="scroll-mt-32 bg-ivory py-16 md:py-24">
        <div className="container-x">
          <SectionHead
            n="02"
            title="Development programmes & initiatives"
            body="Community and capacity-building programmes delivered with partners, grounded in our four practice areas."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programmes.map((e) => (
              <EventCard key={e.title} e={e} />
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {serviceAreas.map((s) => (
              <a
                key={s.slug}
                href={`/services#${s.slug}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-green-dark hover:bg-green hover:text-white"
              >
                {s.short}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="engagements" className="scroll-mt-32 py-16 md:py-24">
        <div className="container-x">
          <SectionHead
            n="03"
            title="Institutional engagements & activities"
            body="Convenings, partnerships and engagements with government, development partners, the private sector and civil society."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {institutional.map((e) => (
              <EventCard key={e.title} e={e} />
            ))}
            {engagements.map((g) => (
              <Link
                key={g.title}
                to={g.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:shadow-[var(--shadow-soft)]"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={g.image} alt={g.title} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-green">Engagement</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{g.title}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{g.body}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-green">
                    View photos <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="announcements" className="scroll-mt-32 bg-green-dark py-16 text-ivory md:py-24">
        <div className="container-x">
          <p className="eyebrow-light">04</p>
          <h2 className="mt-3 display-lg text-ivory">Upcoming events &amp; announcements</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {announcements.map((a) => (
              <li key={a.title} className="flex gap-4 rounded-2xl border border-ivory/15 bg-ivory/5 p-6">
                <Megaphone className="mt-1 h-5 w-5 shrink-0 text-amber" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-amber">{a.date}</p>
                  <p className="mt-1 text-lg font-semibold">{a.title}</p>
                  <p className="mt-1 text-sm text-ivory/75">{a.body}</p>
                  {a.href ? (
                    <Link to={a.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber">
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function SectionHead({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <p className="eyebrow">{n}</p>
        <h2 className="mt-3 display-lg">{title}</h2>
      </div>
      <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-5">{body}</p>
    </div>
  );
}
