import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { gwls, gwls2026Gallery, herContribution } from "@/lib/flagships";

/** The two flagship platform cards — homepage and Our Initiatives. */
export function FlagshipCards() {
  const gwlsImage = gwls.cardImage ?? gwls2026Gallery[0]?.thumb ?? gwls2026Gallery[0]?.src;
  const cards = [
    {
      to: "/her-contribution",
      eyebrow: "Annual · March",
      title: herContribution.name,
      tagline: herContribution.tagline,
      body: "A national platform recognising, documenting and celebrating women's contribution to Kenya's development — through the Women Contribution Forum, Excellence Gala, Women Contribution Index and Women Excellence Awards.",
      image: herContribution.cardImage as string | undefined,
      srcSet: undefined as string | undefined,
      frame: "bg-plum-dark",
      accent: "text-gold",
      button: "bg-gold text-plum-dark",
      titleClass: "font-serif font-normal",
      fallback: false,
    },
    {
      to: gwls.website,
      eyebrow: "Annual · International",
      title: gwls.name,
      tagline: gwls.theme.join(" "),
      body: "An annual international conference advancing women's leadership, influence, innovation and collaboration. The inaugural Summit was held 29–30 October 2026 in Nairobi.",
      image: gwlsImage,
      srcSet: gwls.cardImage ? gwls.cardImageSrcSet : undefined,
      frame: "bg-navy-dark",
      accent: "text-amber",
      button: "bg-amber text-navy-dark",
      titleClass: "font-bold",
      fallback: true,
    },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {cards.map((c) => {
        const external = c.to.startsWith("http");
        const Wrapper = (props: { className: string; children: React.ReactNode }) =>
          external ? (
            <a href={c.to} target="_blank" rel="noopener noreferrer" {...props} />
          ) : (
            <Link to={c.to} {...props} />
          );
        return (
        <Wrapper
          key={c.to}
          className={`group flex flex-col overflow-hidden rounded-[1.5rem] ${c.frame} text-ivory transition hover:-translate-y-1 hover:shadow-[var(--shadow-warm)]`}
        >
          <div className="relative aspect-[16/9] overflow-hidden">
            {/* Branded panel sits underneath; it shows if the photo is missing or fails to load. */}
            {c.fallback ? (
              <div className="absolute inset-0">
                <GwlsMark />
              </div>
            ) : null}
            {c.image ? (
              <img
                src={c.image}
                srcSet={c.srcSet}
                sizes="(min-width: 1024px) 45vw, 90vw"
                width={1280}
                height={853}
                alt=""
                loading="lazy"
                decoding="async"
                className="relative h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            ) : null}
          </div>
          <div className="flex flex-1 flex-col p-8 md:p-10">
            <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${c.accent}`}>{c.eyebrow}</p>
            <h3 className={`mt-3 text-3xl leading-tight text-ivory md:text-4xl ${c.titleClass}`}>{c.title}</h3>
            <p className={`mt-2 text-sm font-semibold ${c.accent}`}>{c.tagline}</p>
            <p className="mt-4 flex-1 text-base leading-relaxed text-ivory/80">{c.body}</p>
            <span className={`mt-8 inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 text-sm font-bold ${c.button}`}>
              Visit platform <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </div>
        </Wrapper>
        );
      })}
    </div>
  );
}

/** Branded GWLS panel used wherever a Summit photograph is not yet available. */
export function GwlsMark({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-end overflow-hidden bg-navy-dark p-6 text-ivory ${className}`}
      aria-hidden
    >
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-amber/30" />
      <div className="absolute -right-4 -top-4 h-40 w-40 rounded-full border border-amber/20" />
      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-amber">GWLS</p>
      <p className="mt-2 text-2xl font-bold leading-none tracking-tight md:text-3xl">
        {gwls.theme.map((w) => (
          <span key={w} className="block">
            {w}
          </span>
        ))}
      </p>
    </div>
  );
}

/** Small "part of EquiRise" signature shown at the foot of each flagship page. */
export function EquiRiseSignature({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <p className={`text-sm ${dark ? "text-ivory/70" : "text-muted-foreground"}`}>
      A flagship platform of{" "}
      <Link to="/about" className={`font-semibold underline underline-offset-4 ${dark ? "text-ivory" : "text-green-dark"}`}>
        EquiRise Development Consulting Limited
      </Link>
    </p>
  );
}
