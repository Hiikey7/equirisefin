import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, CheckCircle2, ExternalLink, FileText, MapPin, Users } from "lucide-react";
import { gwls, gwls2026Gallery, gwls2026GalleryCategories, publications } from "@/lib/flagships";
import { PhotoGallery } from "@/components/PhotoGallery";
import { EquiRiseSignature } from "@/components/FlagshipVisuals";

const TITLE = "Global Women Leadership Summit — Lead. Innovate. Transform. | EquiRise";
const DESC =
  "The Global Women Leadership Summit is an annual international conference by EquiRise Development Consulting advancing women's leadership, influence, innovation and collaboration. The inaugural Summit was held 29–30 October 2026 at Glee Hotel, Runda, Nairobi.";

export const Route = createFileRoute("/global-women-leadership-summit")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      ...(gwls2026Gallery[0] ? [{ property: "og:image", content: gwls2026Gallery[0].src }] : []),
    ],
  }),
  component: GwlsPage,
});

const inaugural = gwls.editions[0];

function GwlsPage() {
  const summitReports = publications.filter((p) => p.category === "Summit Reports");

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy-dark text-ivory">
        {gwls2026Gallery[0] ? (
          <>
            <img src={gwls2026Gallery[0].src} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark via-navy-dark/90 to-navy/40" />
          </>
        ) : (
          <div className="absolute -right-40 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full border border-amber/20" aria-hidden />
        )}
        <div className="container-x py-24 md:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
            An EquiRise Flagship Platform · Annual International Conference
          </p>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.6rem,6.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ivory">
            Global Women Leadership Summit
          </h1>
          <p className="mt-6 flex flex-wrap gap-x-4 text-[clamp(1.5rem,3vw,2.5rem)] font-bold uppercase tracking-[0.06em] text-amber">
            {gwls.theme.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80 md:text-lg">{gwls.intro}</p>

          <dl className="mt-10 grid max-w-3xl gap-4 border-t border-ivory/15 pt-6 text-sm sm:grid-cols-3">
            <Fact icon={Users} label="Edition" value={`${inaugural.label} · ${inaugural.year}`} />
            <Fact icon={CalendarDays} label="Dates" value={inaugural.dates} />
            <Fact icon={MapPin} label="Venue" value={inaugural.venue} />
          </dl>
          <p className="mt-4 text-sm text-ivory/70">{gwls.delegates} delegates · Leaders from across Africa and beyond</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#gallery"
              className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-bold text-navy-dark transition hover:brightness-105"
            >
              View the 2026 gallery <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={gwls.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:bg-ivory/10"
            >
              Summit website <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* GWLS 2026 gallery — priority section */}
      <section id="gallery" className="scroll-mt-32 bg-white py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-navy">Photo gallery</p>
              <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                GWLS 2026 – Inaugural Summit Gallery
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-foreground lg:col-span-6">
              Held on {inaugural.dates} at {inaugural.venue}, the 2026 edition marked the inaugural gathering of the
              Global Women Leadership Summit — bringing together government representatives, institutional leaders,
              speakers and women leaders from across sectors, and establishing the foundation for an annual
              international platform.
            </p>
          </div>
          <div className="mt-12">
            <PhotoGallery
              photos={gwls2026Gallery}
              categories={gwls2026GalleryCategories}
              emptyMessage="Summit photographs are being prepared and will be published in the sections below."
            />
          </div>
        </div>
      </section>

      {/* Introduction, vision & objectives */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-navy">About the Summit</p>
            <h2 className="mt-4 display-lg">Introduction &amp; background</h2>
            {gwls.background.map((p) => (
              <p key={p} className="mt-6 text-lg leading-relaxed text-foreground">
                {p}
              </p>
            ))}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-navy-dark p-7 text-ivory">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber">Vision</p>
                <p className="mt-3 text-base font-semibold leading-snug">{gwls.vision}</p>
              </div>
              <div className="rounded-2xl bg-navy p-7 text-ivory">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber">Mission</p>
                <p className="mt-3 text-base font-semibold leading-snug">{gwls.mission}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {gwls.coreValues.map((v) => (
                <span key={v} className="rounded-full border border-navy/20 bg-white px-4 py-1.5 text-sm font-semibold text-navy">
                  {v}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <h3 className="text-2xl font-bold">What delegates gain</h3>
            <ul className="mt-6 space-y-4">
              {gwls.objectives.map((o) => (
                <li key={o} className="flex gap-3 rounded-xl bg-white p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
                  <span className="text-base font-semibold leading-snug">{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Theme + focus areas */}
      <section className="bg-navy py-20 text-ivory md:py-28">
        <div className="container-x">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber">Summit theme</p>
          <p className="mt-4 text-[clamp(2.4rem,6vw,5rem)] font-bold uppercase leading-none tracking-[-0.02em] text-ivory">
            {gwls.theme.join(" ")}
          </p>
          <h2 className="mt-16 text-2xl font-bold text-ivory">Key focus areas</h2>
          <p className="mt-2 text-ivory/75">Eight areas. One shared vision.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gwls.focusAreas.map((f, i) => (
              <div key={f.t} className="rounded-2xl border border-ivory/10 bg-ivory/5 p-7">
                <p className="text-sm font-bold text-amber">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-xl font-semibold text-ivory">{f.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Speakers, institutions & partners */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x space-y-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-navy">People</p>
            <h2 className="mt-4 display-lg">Speakers &amp; participating institutions</h2>

            <figure className="mt-10 grid overflow-hidden rounded-2xl bg-navy-dark text-ivory md:grid-cols-[minmax(0,18rem)_1fr]">
              <img
                src={gwls.chairperson.image}
                alt={gwls.chairperson.name}
                loading="lazy"
                className="aspect-[4/5] h-full w-full object-cover object-top md:aspect-auto"
              />
              <div className="flex flex-col justify-center p-8 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber">A welcome from the chairperson</p>
                <blockquote className="mt-4 text-xl font-semibold leading-snug md:text-2xl">“{gwls.chairperson.message}”</blockquote>
                <figcaption className="mt-6">
                  <p className="font-semibold">{gwls.chairperson.name}</p>
                  <p className="text-sm text-ivory/70">{gwls.chairperson.role}</p>
                </figcaption>
              </div>
            </figure>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {gwls.speakers.map((s) =>
                s.placeholder ? (
                  <PlaceholderCard key={s.name} title={s.name} note={s.role} />
                ) : (
                  <figure key={s.name} className="overflow-hidden rounded-2xl border border-border bg-card">
                    {s.image ? <img src={s.image} alt={s.name} loading="lazy" className="aspect-[4/5] w-full object-cover" /> : null}
                    <figcaption className="p-5">
                      <p className="font-semibold">{s.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{s.role}</p>
                    </figcaption>
                  </figure>
                ),
              )}
              {gwls.institutions.length === 0 ? (
                <PlaceholderCard title="Participating institutions" note="To be published" />
              ) : null}
            </div>
            {gwls.institutions.length > 0 ? <LogoRow items={gwls.institutions} /> : null}
          </div>

          <div>
            <h2 className="display-lg">Strategic partners</h2>
            {gwls.partners.length > 0 ? (
              <LogoRow items={gwls.partners} />
            ) : (
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <PlaceholderCard title="Strategic partners" note="To be published" />
              </div>
            )}
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-ivory hover:bg-navy-dark"
            >
              Partner with the Summit <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Editions + reports */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-navy">Editions</p>
            <h2 className="mt-4 display-lg">Previous &amp; upcoming editions</h2>
            <ol className="mt-10 space-y-4">
              {gwls.editions.map((e) => (
                <li
                  key={e.year}
                  className={`flex flex-col gap-4 rounded-2xl p-7 sm:flex-row sm:items-center ${
                    e.status === "completed" ? "bg-navy-dark text-ivory" : "border border-dashed border-navy/30 bg-white"
                  }`}
                >
                  <p className={`text-5xl font-bold ${e.status === "completed" ? "text-amber" : "text-navy"}`}>{e.year}</p>
                  <div className="sm:ml-6">
                    <p className="text-lg font-semibold">
                      {e.label}{" "}
                      <span className="ml-2 rounded-full bg-amber/20 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider">
                        {e.status === "completed" ? "Held" : "Upcoming"}
                      </span>
                    </p>
                    <p className={`mt-1 text-sm ${e.status === "completed" ? "text-ivory/75" : "text-muted-foreground"}`}>
                      {e.dates} · {e.venue}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-navy">Knowledge</p>
            <h2 className="mt-4 display-lg">Summit reports &amp; publications</h2>
            <ul className="mt-10 space-y-4">
              {summitReports.map((p) => (
                <li key={p.title} className="rounded-2xl bg-white p-6">
                  <div className="flex items-start gap-3">
                    <FileText className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
                    <div>
                      <p className="font-semibold leading-snug">{p.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{p.summary}</p>
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-navy">
                          Download {p.format ?? ""} <ArrowRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-amber">Forthcoming</p>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/insights" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:underline">
              All insights &amp; publications <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-dark py-16 text-ivory md:py-20">
        <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-ivory">Be part of GWLS 2027</h2>
            <p className="mt-2 text-ivory/75">Register interest as a delegate, speaker or partner for the next edition.</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {gwls.links.map((l) => (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-4 py-2 text-sm font-semibold text-ivory hover:bg-ivory/10"
                  >
                    {l.label} <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <EquiRiseSignature tone="dark" />
            </div>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-bold text-navy-dark hover:brightness-105"
          >
            Register interest <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

function Fact({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div>
      <dt className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber">
        <Icon className="h-3.5 w-3.5" /> {label}
      </dt>
      <dd className="mt-1 font-semibold text-ivory">{value}</dd>
    </div>
  );
}

function PlaceholderCard({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex min-h-40 flex-col justify-end rounded-2xl border border-dashed border-navy/30 p-6">
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{note}</p>
    </div>
  );
}

function LogoRow({ items }: { items: { name: string; logo?: string; url?: string }[] }) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((it) => {
        const inner = it.logo ? (
          <img src={it.logo} alt={it.name} loading="lazy" className="max-h-16 max-w-[80%] object-contain" />
        ) : (
          <span className="text-center text-sm font-semibold">{it.name}</span>
        );
        const cls = "flex h-28 items-center justify-center rounded-2xl border border-border bg-white p-4";
        return it.url ? (
          <a key={it.name} href={it.url} target="_blank" rel="noopener noreferrer" className={cls}>
            {inner}
          </a>
        ) : (
          <div key={it.name} className={cls}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}
