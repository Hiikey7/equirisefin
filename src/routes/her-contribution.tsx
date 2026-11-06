import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, BookOpen, CalendarDays, Clock, Mic2, Sparkles, Star } from "lucide-react";
import { herContribution as hc } from "@/lib/flagships";
import { PhotoGallery } from "@/components/PhotoGallery";
import { EquiRiseSignature } from "@/components/FlagshipVisuals";

const TITLE = "Her Contribution — Recognising Women's Impact | EquiRise";
const DESC =
  "Her Contribution is an annual national platform by EquiRise Development Consulting recognising, documenting and celebrating women's contribution to Kenya's development — the Women Contribution Forum, Excellence Gala, Women Contribution Index and Women Excellence Awards.";

export const Route = createFileRoute("/her-contribution")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:image", content: hc.heroImage },
    ],
  }),
  component: HerContributionPage,
});

/** Her Contribution uses a serif display face to give it a distinct, premium identity. */
const serif = "font-serif";

const components = [
  { id: "forum", letter: "A", title: hc.forum.title, icon: Mic2 },
  { id: "gala", letter: "B", title: hc.gala.title, icon: Sparkles },
  { id: "index", letter: "C", title: hc.index.title, icon: BookOpen },
  { id: "awards", letter: "D", title: hc.awards.title, icon: Award },
];

function HerContributionPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-plum-dark text-ivory">
        <img src={hc.heroImage} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-plum-dark via-plum-dark/90 to-plum/40" />
        <div className="container-x py-24 md:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">An EquiRise Flagship Platform</p>
          <h1 className={`mt-6 text-[clamp(3rem,8vw,6.5rem)] font-normal leading-[0.95] tracking-tight text-ivory ${serif}`}>
            Her Contribution
          </h1>
          <p className={`mt-6 max-w-2xl text-xl italic text-gold md:text-2xl ${serif}`}>{hc.tagline}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80 md:text-lg">{hc.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#register"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-plum-dark transition hover:brightness-105"
            >
              Register interest <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#programme"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:bg-ivory/10"
            >
              Explore the programme
            </a>
          </div>
          <p className="mt-10 inline-flex items-center gap-2 text-sm text-ivory/70">
            <CalendarDays className="h-4 w-4 text-gold" /> {hc.period}
          </p>
        </div>
      </section>

      {/* About + four components */}
      <section id="programme" className="scroll-mt-32 bg-ivory py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-plum">The platform</p>
              <h2 className={`mt-4 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight ${serif}`}>
                Beyond celebration — recognition that is documented and lasting.
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-foreground lg:col-span-7 lg:pt-10">{hc.introLong}</p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {components.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="group flex flex-col rounded-2xl border border-plum/15 bg-white p-7 transition hover:-translate-y-1 hover:border-plum/40"
              >
                <div className="flex items-center justify-between">
                  <span className={`text-4xl text-gold ${serif}`}>{c.letter}</span>
                  <c.icon className="h-5 w-5 text-plum" />
                </div>
                <h3 className="mt-6 text-lg font-semibold leading-snug">{c.title}</h3>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-plum">
                  Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* A. Forum */}
      <section id="forum" className="scroll-mt-32 bg-white py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ComponentLabel letter="A" />
            <h2 className={`mt-4 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight ${serif}`}>{hc.forum.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground">{hc.forum.summary}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-plum/10 px-4 py-2 text-sm font-semibold text-plum">
              <Clock className="h-4 w-4" /> {hc.forum.time}
            </p>
            <div className="mt-8 aspect-[4/3] overflow-hidden rounded-2xl">
              <img src={hc.images.forum} alt="Keynote address to women leaders" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </div>
          </div>
          <ol className="divide-y divide-plum/10 border-y border-plum/10 lg:col-span-7">
            {hc.forum.programme.map((item, i) => (
              <li key={item} className="flex items-baseline gap-6 py-5">
                <span className={`w-8 shrink-0 text-2xl text-gold ${serif}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-semibold">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* B. Gala */}
      <section id="gala" className="relative isolate scroll-mt-32 overflow-hidden bg-plum-dark py-20 text-ivory md:py-28">
        <img src={hc.images.gala} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-plum-dark/80 via-plum-dark/90 to-plum-dark" />
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ComponentLabel letter="B" dark />
            <h2 className={`mt-4 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight text-ivory ${serif}`}>
              {hc.gala.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ivory/80">{hc.gala.summary}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-sm font-semibold text-gold">
              <Clock className="h-4 w-4" /> {hc.gala.time}
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {hc.gala.programme.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-ivory/10 bg-ivory/5 p-5">
                <Star className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="font-semibold">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* C. Index */}
      <section id="index" className="scroll-mt-32 bg-ivory py-20 md:py-28">
        <div className="container-x">
          <div className="max-w-3xl">
            <ComponentLabel letter="C" />
            <h2 className={`mt-4 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight ${serif}`}>{hc.index.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground">{hc.index.summary}</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {hc.index.sectors.map((s) => (
              <span key={s} className="rounded-full border border-plum/20 bg-white px-5 py-2.5 text-sm font-semibold text-plum">
                {s}
              </span>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-dashed border-plum/30 bg-white p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-plum">Research &amp; reports</p>
              <p className="mt-2 text-foreground">
                Index research, reports and documented contributions will be published here and in Insights &amp; Publications.
              </p>
            </div>
            <Link
              to="/insights"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-plum px-5 py-3 text-sm font-semibold text-ivory hover:bg-plum-dark"
            >
              View publications <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* D. Awards */}
      <section id="awards" className="scroll-mt-32 bg-white py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ComponentLabel letter="D" />
            <h2 className={`mt-4 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight ${serif}`}>{hc.awards.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground">{hc.awards.summary}</p>
            <div className="mt-8 aspect-[16/10] overflow-hidden rounded-2xl">
              <img src={hc.images.awards} alt="Women leaders celebrating together" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="space-y-4 lg:col-span-6">
            <div className="rounded-2xl bg-plum-dark p-8 text-ivory">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Special tributes</p>
              <ul className="mt-5 space-y-3">
                {hc.awards.special.map((s) => (
                  <li key={s} className={`flex items-center gap-3 text-xl ${serif}`}>
                    <Award className="h-5 w-5 shrink-0 text-gold" /> {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {hc.awards.categories.map((c) => (
                <div
                  key={c.name}
                  className={`rounded-2xl p-6 ${c.placeholder ? "border border-dashed border-plum/30" : "border border-plum/15 bg-ivory"}`}
                >
                  <p className="font-semibold">{c.name}</p>
                  {c.note ? <p className="mt-1 text-sm text-muted-foreground">{c.note}</p> : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Announcements & registration */}
      <section id="register" className="scroll-mt-32 bg-plum py-20 text-ivory md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Announcements &amp; registration</p>
            <h2 className={`mt-4 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight text-ivory ${serif}`}>
              {hc.nextEdition}
            </h2>
            <ul className="mt-8 space-y-4">
              {hc.announcements.map((a) => (
                <li key={a.title} className="rounded-xl border border-ivory/15 bg-ivory/5 p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold">{a.date}</p>
                  <p className="mt-1 text-lg font-semibold">{a.title}</p>
                  <p className="mt-1 text-sm text-ivory/75">{a.body}</p>
                  {a.url ? (
                    <a href={a.url} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                      Details <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-ivory p-8 text-foreground lg:col-span-5">
            <h3 className={`text-2xl font-normal ${serif}`}>Take part</h3>
            <p className="mt-3 text-muted-foreground">
              Register your interest to attend, nominate, speak or partner. We will contact you when registration opens.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-plum px-6 py-3.5 text-sm font-bold text-ivory hover:bg-plum-dark"
              >
                Register interest <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-plum px-6 py-3.5 text-sm font-semibold text-plum hover:bg-plum/5"
              >
                Partnership enquiries
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-ivory py-20 md:py-24">
        <div className="container-x">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-plum">Gallery</p>
          <h2 className={`mt-4 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight ${serif}`}>Moments of recognition</h2>
          <p className="mt-4 max-w-2xl text-lg text-foreground/80">
            From EquiRise’s International Women’s Day 2026 convening — the gathering from which Her Contribution grows.
          </p>
          <div className="mt-10">
            <PhotoGallery
              photos={hc.gallery}
              categories={["IWD 2026", "Women Contribution Forum", "Excellence Gala", "Women Excellence Awards"]}
              emptyMessage="Photographs from the first edition of Her Contribution will appear here."
            />
          </div>
          <div className="mt-14 border-t border-plum/10 pt-6">
            <EquiRiseSignature />
          </div>
        </div>
      </section>
    </>
  );
}

function ComponentLabel({ letter, dark = false }: { letter: string; dark?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${dark ? "text-gold" : "text-plum"}`}>
      Component {letter}
    </p>
  );
}
