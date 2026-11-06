import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Sparkles,
  Users,
  HeartHandshake,
  ShieldCheck,
  Building2,
  Rocket,
  Compass,
  CheckCircle2,
  Quote,
  MapPin,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
} from "lucide-react";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero.jpg";
import impactImg from "@/assets/impact.jpg";
import communityImg from "@/assets/community.jpg";
import { serviceAreas, serviceImages, testimonials, faqs } from "@/lib/content";
import { FlagshipCards } from "@/components/FlagshipVisuals";
import { ConsultationForm } from "@/components/ConsultationForm";
import { BookTrainingForm } from "@/components/BookTrainingForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EquiRise Development Consulting Limited — Building Inclusive Leadership. Creating Lasting Impact." },
      {
        name: "description",
        content:
          "EquiRise Development Consulting Limited works with governments, institutions, organisations and communities to strengthen leadership, advance gender equality, promote institutional development and deliver sustainable social impact. Home of Her Contribution and the Global Women Leadership Summit.",
      },
      { name: "author", content: "EquiRise Development Consulting Limited" },
    ],
  }),
  component: Home,
});

const serviceIcons = [Compass, HeartHandshake, ShieldCheck, Building2, Users, Rocket];


function Home() {
  return (
    <>
      <Hero />

      <Services />
      <FlagshipPlatforms />
      <Impact />
      <WhyUs />
      <HowWeWork />
      <MidCTA />
      <Testimonials />
      <Partners />
      <FAQ />
    </>
  );
}

/** Hero background slides — swap or add images here. */
const heroSlides = [
  { src: heroImg, position: "object-[64%_center] md:object-center" },
  { src: communityImg, position: "object-center" },
  { src: "/iwd2026/1000991141.jpg", position: "object-[70%_center] md:object-center" },
  // GWLS 2026 group photo — web-sized copy of /public/global.jpg
  { src: "/global-1920.jpg", position: "object-[60%_center] md:object-center" },
];
const HERO_INTERVAL_MS = 6000;

function Hero() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [trainingOpen, setTrainingOpen] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), HERO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [slide]);

  return (
    <>
      <section className="relative left-1/2 isolate flex min-h-[calc(100svh-7rem)] w-screen max-w-none -translate-x-1/2 flex-col justify-center overflow-hidden bg-green-dark">
        <div className="absolute inset-0 -z-10">
          {heroSlides.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt=""
              aria-hidden
              fetchPriority={i === 0 ? "high" : "low"}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-in-out ${s.position} ${
                i === slide ? "opacity-100" : "opacity-0"
              }`}
              width={1600}
              height={1200}
            />
          ))}
          <div className="absolute inset-0 gradient-hero-overlay" />
        </div>
        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2" role="tablist" aria-label="Hero images">
          {heroSlides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === slide}
              aria-label={`Show image ${i + 1}`}
              onClick={() => setSlide(i)}
              className={`h-2 rounded-full transition-all ${i === slide ? "w-8 bg-amber" : "w-2 bg-ivory/50 hover:bg-ivory/80"}`}
            />
          ))}
        </div>
        <div className="container-x py-16 md:py-20">
          <div className="max-w-[650px]">
          <p className="inline-flex rounded-full border border-ivory/25 bg-ivory/10 px-3 py-1.5 text-[0.65rem] md:text-xs font-semibold uppercase tracking-[0.16em] text-ivory">
            Development Consulting · Leadership · Governance · Gender Equality
          </p>
          <h1 className="mt-6 text-[clamp(2.7rem,6vw,5rem)] font-bold leading-[.92] tracking-[-.045em] text-ivory">
            Building Inclusive Leadership. <span className="text-amber">Creating Lasting Impact.</span>
          </h1>
          <p className="mt-6 text-base md:text-lg text-ivory/80 max-w-xl leading-relaxed">
            EquiRise Development Consulting Limited works with institutions, governments,
            organisations and communities to strengthen leadership, advance gender equality,
            promote institutional development and deliver sustainable social impact.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => setConsultationOpen(true)}
              className="group inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-bold text-green-dark shadow-[var(--shadow-warm)] hover:brightness-105 transition cursor-pointer"
            >
              Request a Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => setTrainingOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/40 bg-ivory/10 backdrop-blur px-6 py-3.5 text-sm font-semibold text-ivory hover:bg-ivory/20 transition cursor-pointer"
            >
              Book a Training
            </button>
          </div>
          <a
            href="#flagship-platforms"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ivory/85 underline-offset-4 hover:underline"
          >
            Explore our flagship platforms <ArrowRight className="h-4 w-4" />
          </a>
          </div>
        </div>
      </section>

      <ConsultationForm open={consultationOpen} onOpenChange={setConsultationOpen} />
      <BookTrainingForm open={trainingOpen} onOpenChange={setTrainingOpen} />
    </>
  );
}

function Partners() {
  const partnerLogos = [
    "/partner/brand-logo-1.png",
    "/partner/brand-logo-2.png",
    "/partner/brand-logo-3.png",
    "/partner/brand-logo-4.png",
    "/partner/brand-logo-5.png",
    "/partner/Bidii Logo.png",
    "/partner/g1.png",
    "/partner/g2.png",
  ];

  return (
    <section className="overflow-hidden border-y border-border bg-background py-12 md:py-16">
      <div className="container-x">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-foreground">
          Our trusted partners &amp; clients
        </p>
      </div>
      <div className="relative left-1/2 mt-8 w-screen -translate-x-1/2 overflow-hidden border-t border-border">
        <div className="flex w-max items-center" style={{ animation: "marquee 55s linear 5s infinite" }}>
          {[...partnerLogos, ...partnerLogos].map((logo, i) => (
            <div key={`${logo}-${i}`} className="flex h-36 w-[50vw] shrink-0 items-center justify-center border-r border-border px-8 sm:w-[33.333vw] lg:w-[20vw]">
              <img src={logo} alt="Partner logo" className="max-h-24 max-w-[75%] object-contain" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const cardStyles = [
    "bg-green text-white",
    "bg-green text-white",
    "bg-green text-white",
    "bg-green text-white",
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-ivory">
      <div className="container-x">
        <p className="inline-flex items-center rounded-full border border-green/20 bg-white px-4 py-1.5 text-sm font-semibold text-green-dark">
          <Sparkles className="mr-2 h-4 w-4" /> What we do
        </p>
        <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="max-w-3xl text-[clamp(2rem,3.1vw,2.65rem)] font-bold leading-[1.04] tracking-[-0.03em]">Essential services for stronger institutions &amp; communities</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              We strengthen institutions, empower communities, and create lasting impact through
              practical consulting, capacity building, and development solutions.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {serviceAreas.map((s, i) => (
            <a
              key={s.slug}
              href={`/services#${s.slug}`}
              className={`group relative flex min-h-[440px] flex-col rounded-[1.35rem] border-0 pb-12 shadow-none transition duration-300 hover:-translate-y-1 ${cardStyles[i]}`}
            >
              <div className="h-48 w-full shrink-0 overflow-hidden rounded-t-[1.35rem] bg-stone">
                <img
                  src={serviceImages[s.slug] ?? "/PNG/5.jpeg"}
                  alt={s.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col px-8 pt-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">
                  {s.number}
                </p>
                <h3 className="mt-3 text-xl font-semibold leading-[1.08] text-inherit">{s.title}</h3>
                <p className="mt-7 text-base leading-relaxed opacity-75">{s.tagline}</p>
                <span className="absolute bottom-0 left-0 z-10 inline-flex w-fit translate-y-1/2 items-center gap-2 rounded-full bg-green-dark px-5 py-2.5 text-sm font-bold text-white ring-[16px] ring-ivory">
                  Explore more{" "}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Impact() {
  const commitments = [
    {
      title: "Building Strong Leaders",
      description:
        "Supporting leaders who inspire innovation, accountability, collaboration, and ethical decision-making.",
    },
    {
      title: "Strengthening Institutions",
      description:
        "Helping organizations improve governance, systems, processes, and organizational effectiveness.",
    },
    {
      title: "Advancing Gender Equality",
      description:
        "Promoting inclusive leadership, equal opportunities, and workplaces where everyone can contribute and thrive.",
    },
    {
      title: "Supporting Organizational Transformation",
      description: "Helping organizations adapt, innovate, and successfully navigate change.",
    },
    {
      title: "Empowering Communities",
      description:
        "Designing programmes that strengthen livelihoods, promote participation, and improve community resilience.",
    },
    {
      title: "Promoting Sustainable Development",
      description:
        "Supporting organizations in creating economic, social, and environmental value that benefits present and future generations.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch">
          <div className="grid grid-cols-2 grid-rows-[240px_200px] gap-4 md:grid-cols-[0.34fr_0.66fr] md:grid-rows-[420px_300px] lg:grid-rows-[430px_320px]">
            <div className="col-span-2 overflow-hidden rounded-[1.35rem]">
              <img
                src={communityImg}
                alt="Community enterprise cooperative"
                className="h-full w-full object-cover"
                loading="lazy"
                width={1408}
                height={1008}
              />
            </div>
            <div className="flex min-h-52 flex-col items-center justify-center rounded-[1.35rem] bg-green p-6 text-center text-white">
              <CheckCircle2 className="h-9 w-9" />
              <p className="mt-5 font-display text-5xl font-bold">94%</p>
              <p className="mt-3 text-sm leading-relaxed text-white">
                Report measurable culture change within 12 months
              </p>
            </div>
            <div className="min-h-52 overflow-hidden rounded-[1.35rem]">
              <img src={impactImg} alt="EquiRise community impact" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </div>

          <div className="grid gap-4 lg:grid-rows-[430px_320px]">
            <div className="flex flex-col justify-start">
            <p className="inline-flex w-fit items-center rounded-full border border-green/20 px-4 py-1.5 text-sm font-semibold text-green-dark">
              <Sparkles className="mr-2 h-4 w-4" /> Our impact
            </p>
            <h2 className="mt-5 text-[clamp(2.25rem,3.7vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              Creating Stronger Organizations. Empowering Communities.
            </h2>

            <div className="mt-6 space-y-4 text-foreground">
              <p className="text-base leading-relaxed md:text-lg">
                We help organizations strengthen leadership, improve governance, build institutional
                capacity, and create inclusive workplaces. We also partner with communities to
                advance health, gender equality, economic empowerment, and sustainable livelihoods.
              </p>
              <p className="text-base leading-relaxed md:text-lg">
                Our impact is reflected in stronger institutions, empowered people, and more
                resilient communities.
              </p>
            </div>
            <Link to="/about" className="mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-green px-6 py-3 text-sm font-bold text-white">
              More about us <ArrowRight className="h-4 w-4" />
            </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:h-[320px]">
              <div className="h-full rounded-[1.35rem] bg-stone/70 p-7">
                <p className="text-amber text-xl tracking-widest">★★★★★</p>
                <p className="mt-5 text-5xl font-bold text-green-dark">4.9<span className="text-xl">/5</span></p>
                <div className="my-6 h-px bg-green-dark/15" />
                <p className="text-lg font-semibold">Partner satisfaction</p>
              </div>
              <div className="h-full rounded-[1.35rem] bg-stone/70 p-7">
                <h3 className="text-xl font-semibold">How we create impact</h3>
                <div className="mt-8 flex flex-wrap gap-2">
                  {commitments.map((item) => (
                    <span key={item.title} className="rounded-full border border-green-dark/20 bg-white px-3 py-1.5 text-xs font-semibold text-green-dark">
                      {item.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    {
      t: "We Listen Before We Advise",
      d: "Every organization is unique. We take time to understand your goals, challenges, and context before developing solutions.",
    },
    {
      t: "We Deliver Practical Solutions",
      d: "Our recommendations are realistic, actionable, and designed for implementation—not reports that sit on shelves.",
    },
    {
      t: "We Build Capacity",
      d: "Our work equips your people with the skills, systems, and confidence needed to sustain improvements long after our engagement.",
    },
    {
      t: "Cross-Sector Expertise",
      d: "Our experience across government, development, corporate, financial, education, and community sectors enables us to provide integrated solutions.",
    },
    {
      t: "We Value Partnerships",
      d: "We see every client relationship as a partnership built on trust, respect, transparency, and shared success.",
    },
    {
      t: "We Focus on Sustainable Impact",
      d: "Everything we do is designed to strengthen organizations, empower communities, and create lasting social and economic impact.",
    },
  ];

  return (
    <section className="pt-20 pb-10 md:pt-28 md:pb-14 bg-ivory">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center rounded-full border border-green/20 bg-white px-4 py-1.5 text-sm font-semibold text-green-dark">
              <Sparkles className="mr-2 h-4 w-4" /> Why EquiRise
            </p>
            <h2 className="mt-5 max-w-xl text-[clamp(2.2rem,3.5vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              What makes our approach different?
            </h2>
          </div>
          <Link to="/services" className="inline-flex items-center gap-3 rounded-full bg-green px-6 py-3 text-sm font-bold text-white">
            Browse our services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_1.08fr_1fr]">
          <div className="grid gap-5">
            {items.slice(0, 3).map((it, i) => (
              <article key={it.t} className="flex min-h-[230px] flex-col rounded-[1.35rem] bg-white p-7">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-green-dark text-sm font-bold text-white">0{i + 1}</span>
                  <h3 className="text-xl font-semibold leading-tight">{it.t}</h3>
                </div>
                <div className="my-6 h-px bg-green-dark/15" />
                <p className="text-base leading-relaxed text-foreground">{it.d}</p>
              </article>
            ))}
          </div>

          <div className="flex min-h-[730px] flex-col overflow-hidden rounded-[1.35rem] bg-green">
            <img src={impactImg} alt="EquiRise consulting in action" className="min-h-0 flex-1 object-cover" loading="lazy" />
            <div className="border-t-4 border-ivory bg-green px-7 py-7 text-center text-white">
              <p className="text-lg font-semibold">Need a tailored solution?</p>
              <Link to="/contact" className="text-lg font-bold underline underline-offset-4">Talk to us</Link>
            </div>
          </div>

          <div className="grid gap-5">
            {items.slice(3, 6).map((it, i) => (
              <article key={it.t} className="flex min-h-[230px] flex-col rounded-[1.35rem] bg-white p-7">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-green-dark text-sm font-bold text-white">0{i + 4}</span>
                  <h3 className="text-xl font-semibold leading-tight">{it.t}</h3>
                </div>
                <div className="my-6 h-px bg-green-dark/15" />
                <p className="text-base leading-relaxed text-foreground">{it.d}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HowWeWork() {
  const [openStep, setOpenStep] = useState<number | null>(null);
  const steps = [
    {
      n: "01",
      t: "Listen",
      d: "We start with a discovery conversation — context, constraints, and the change you're trying to make.",
    },
    {
      n: "02",
      t: "Diagnose",
      d: "Assessments, interviews, and data that tell you the truth of where you are — kindly and clearly.",
    },
    {
      n: "03",
      t: "Design",
      d: "The lightest intervention that will move the needle. No bloated decks, no vanity workshops.",
    },
    {
      n: "04",
      t: "Deliver",
      d: "Facilitated together with your team so capability lives with you when we leave.",
    },
    {
      n: "05",
      t: "Sustain",
      d: "Coaching, review, and light-touch accompaniment so change compounds.",
    },
  ];
  return (
    <section className="pt-10 pb-20 md:pt-14 md:pb-28 bg-ivory text-foreground">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center rounded-full border border-green/20 bg-white px-4 py-1.5 text-sm font-semibold text-green-dark">
            <Sparkles className="mr-2 h-4 w-4" /> How we work
          </p>
          <h2 className="mt-5 text-[clamp(2.4rem,4vw,3.6rem)] font-bold leading-none tracking-[-0.035em] text-foreground">
            05 Steps — Process
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-foreground">
            We partner with clients through a practical process designed to create meaningful and sustainable change.
          </p>
        </div>

        <div className="relative mt-20">
          <div className="absolute left-[10%] right-[10%] top-[-42px] hidden border-t border-dashed border-green-dark/70 lg:block" />
          <ol className="grid gap-2 md:grid-cols-2 md:gap-5 lg:grid-cols-5">
            {steps.map((s, i) => (
              <li
                key={s.n}
                className="relative flex flex-col rounded-[1.35rem] bg-white p-7"
              >
                <span className="absolute -top-[48px] left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-green-dark bg-green ring-4 ring-ivory lg:block" />
                <button
                  type="button"
                  onClick={() => setOpenStep(openStep === i ? null : i)}
                  className="flex w-full items-center gap-4 text-left md:cursor-default"
                  aria-expanded={openStep === i}
                >
                  <span className="text-4xl font-semibold leading-none text-green-dark">{s.n}.</span>
                  <h3 className="text-xl font-semibold leading-tight text-foreground">{s.t}</h3>
                  <span className="ml-auto md:hidden">
                    {openStep === i ? <ChevronUp className="h-5 w-5 text-green" /> : <ChevronDown className="h-5 w-5 text-green" />}
                  </span>
                </button>
                <div className={openStep === i ? "block" : "hidden md:block"}>
                  <div className="my-6 h-px bg-green-dark/15" />
                  <p className="text-base leading-relaxed text-foreground">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function FlagshipPlatforms() {
  return (
    <section id="flagship-platforms" className="scroll-mt-32 py-20 md:py-28 bg-background">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center rounded-full border border-green/20 bg-white px-4 py-1.5 text-sm font-semibold text-green-dark">
              <Sparkles className="mr-2 h-4 w-4" /> Our flagship platforms
            </p>
            <h2 className="mt-5 text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.04] tracking-[-0.03em]">
              Two annual platforms advancing women's leadership and influence.
            </h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg lg:col-span-5">
            Convened by EquiRise, each platform has its own identity and purpose — and both carry our mission of
            inclusive leadership and lasting impact.
          </p>
        </div>
        <div className="mt-12">
          <FlagshipCards />
        </div>
      </div>
    </section>
  );
}

function MidCTA() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [trainingOpen, setTrainingOpen] = useState(false);

  return (
    <section className="bg-ivory pb-20 md:pb-28">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[1.5rem] bg-green-dark">
          <img
            src={impactImg}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-green-dark via-green-dark/90 to-green-dark/60" />
          <div className="grid gap-8 p-10 md:p-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow-light">Work with us</p>
              <h2 className="mt-4 text-[clamp(1.9rem,3.2vw,2.8rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ivory">
                Ready to strengthen your leadership, institution or programme?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">
                Start with a conversation. We'll listen to your goals and context, then shape a practical way forward.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => setConsultationOpen(true)}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-bold text-green-dark transition hover:brightness-105"
              >
                Request a Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => setTrainingOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/40 bg-ivory/10 px-6 py-3.5 text-sm font-semibold text-ivory transition hover:bg-ivory/20"
              >
                Book a Training
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConsultationForm open={consultationOpen} onOpenChange={setConsultationOpen} />
      <BookTrainingForm open={trainingOpen} onOpenChange={setTrainingOpen} />
    </section>
  );
}

function Testimonials() {
  const scrollerRef = useState<HTMLDivElement | null>(null);
  const ref = (el: HTMLDivElement | null) => scrollerRef[1](el);
  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef[0];
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };
  return (
    <section className="py-20 md:py-28 bg-stone/60">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <div className="max-w-2xl mx-auto text-center">
            <p className="eyebrow">In their words</p>
            <h2 className="mt-4 display-lg">The people we've walked with.</h2>
          </div>
          <div className="hidden md:flex gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => scrollBy(-1)}
              className="h-11 w-11 grid place-items-center rounded-full border border-border bg-card hover:bg-green hover:text-ivory hover:border-green transition-colors"
            >
              <ChevronRight className="h-4 w-4 rotate-180" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => scrollBy(1)}
              className="h-11 w-11 grid place-items-center rounded-full border border-border bg-card hover:bg-green hover:text-ivory hover:border-green transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div
          ref={ref}
          className="mt-14 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="snap-start shrink-0 w-[85%] sm:w-[60%] lg:w-[calc((100%-3rem)/3)] rounded-2xl bg-card border border-border p-8 flex flex-col"
            >
              <Quote className="h-8 w-8 text-green/50" />
              <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed text-foreground">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-border">
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-28 bg-stone/60">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Frequently asked</p>
          <h2 className="mt-4 display-lg">Questions we hear often.</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Can't find what you're looking for?{" "}
            <Link to="/contact" className="text-green font-semibold hover:underline">
              Send us a note
            </Link>{" "}
            — we usually respond within a working day.
          </p>
        </div>
        <div className="lg:col-span-7">
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-lg font-semibold text-foreground">{f.q}</span>
                  {open === i ? (
                    <Minus className="h-5 w-5 text-green shrink-0" />
                  ) : (
                    <Plus className="h-5 w-5 text-green shrink-0" />
                  )}
                </button>
                {open === i && (
                  <div className="pb-6 -mt-2 text-muted-foreground leading-relaxed max-w-2xl">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

