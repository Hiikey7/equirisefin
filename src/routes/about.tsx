import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Download,
  Handshake,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import aboutImg from "@/assets/about.jpg";
import communityImg from "@/assets/community.jpg";
import { ConsultationForm } from "@/components/ConsultationForm";
import { FlagshipCards } from "@/components/FlagshipVisuals";
import { faqs, industries, serviceAreas } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — EquiRise Development Consulting Limited" },
      {
        name: "description",
        content:
          "EquiRise Development Consulting Limited is a development consulting institution working in leadership development, governance, gender equality, institutional strengthening and sustainable development across Africa.",
      },
      { property: "og:title", content: "About Us — EquiRise Development Consulting Limited" },
      {
        property: "og:description",
        content: "Building Stronger Organizations. Empowering People. Creating Lasting Impact.",
      },
    ],
  }),
  component: About,
});

const values = [
  {
    icon: ShieldCheck,
    t: "Integrity",
    d: "We conduct our work with honesty, transparency, professionalism, and accountability. Trust is the foundation of every successful partnership.",
  },
  {
    icon: Award,
    t: "Excellence",
    d: "We pursue the highest standards of quality in everything we do, continually seeking innovative approaches that deliver exceptional value to our clients.",
  },
  {
    icon: Handshake,
    t: "Collaboration",
    d: "We believe the best solutions are created through partnership. We listen carefully, work closely with our clients, and value diverse perspectives.",
  },
  {
    icon: Users,
    t: "Inclusion",
    d: "We promote equality, diversity, and meaningful participation, recognizing that organizations perform better when everyone has the opportunity to contribute and lead.",
  },
  {
    icon: Sparkles,
    t: "Innovation",
    d: "We embrace creativity, continuous learning, and forward-thinking solutions that help organizations respond to emerging challenges and opportunities.",
  },
  {
    icon: Leaf,
    t: "Sustainability",
    d: "We design solutions that strengthen organizations today while building the capacity and resilience needed for tomorrow.",
  },
];

const whyChoose = [
  {
    t: "Tailored Solutions",
    d: "Every solution is customised to your organisation's goals, operating context, and long-term objectives to deliver measurable results.",
  },
  {
    t: "Multidisciplinary Expertise",
    d: "Our experienced consultants combine diverse technical expertise with practical implementation experience to deliver high-quality, evidence-informed advisory and training.",
  },
  {
    t: "Practical & Results-Focused",
    d: "We apply participatory, evidence-based approaches that strengthen organisational performance, improve leadership, and create measurable, lasting impact.",
  },
  {
    t: "Sustainable Partnerships",
    d: "We build trusted, long-term relationships, working alongside clients to strengthen systems and catalyse continuous organisational growth.",
  },
];

const team = [
  { name: "Mary Gloria Awinja, MCIPS", role: "Founder & Principal Consultant", image: "/team/gloria.png", href: "/team/mary-gloria-awinja" },
  { name: "Dr. Mary Keah Otieno", role: "Medical Doctor & Holistic Weight Management Specialist", image: "/team/mary.png", href: "/team/dr-mary-keah-otieno" },
  { name: "Dr. Samson Ndonye", role: "Governance, Organizational Development & Capacity Building Consultant", image: "/team/role1.png", href: "/team/member-4" },
  { name: "Dr. Margaret Kagwe Njuguna", role: "Mental Health & Psychosocial Wellbeing Consultant", image: "/team/role2.png", href: "/team/member-5" },
  { name: "Salome Ayany, CPM, CHRP-K", role: "Organizational Development & Operations Consultant", image: "/team/salome.png", href: "/team/salome-ayany" },
];

/** Facts only — no invented metrics. */
const facts = [
  { n: String(serviceAreas.length), l: "Practice areas" },
  { n: String(industries.length), l: "Sectors served" },
  { n: "2", l: "Annual flagship platforms" },
];

function About() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  return (
    <>
      {/* Hero */}
      <section id="about-equirise" className="scroll-mt-32 bg-ivory pb-16 pt-16 md:pb-24 md:pt-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center rounded-full border border-green/20 bg-white px-4 py-1.5 text-sm font-semibold text-green-dark">
              <Sparkles className="mr-2 h-4 w-4" /> About EquiRise
            </p>
            <h1 className="mt-6 text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.04em]">
              Building Stronger Organizations. Empowering People.{" "}
              <span className="text-green">Creating Lasting Impact.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">
              EquiRise Development Consulting Limited is a development consulting institution working in leadership
              development, governance, gender equality, institutional strengthening and sustainable development across
              Africa.
            </p>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-green-dark/15 pt-6">
              {facts.map((f) => (
                <div key={f.l}>
                  <dt className="sr-only">{f.l}</dt>
                  <dd className="text-4xl font-bold text-green-dark md:text-5xl">{f.n}</dd>
                  <p className="mt-1 text-sm leading-snug text-foreground/70">{f.l}</p>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden rounded-[1.75rem] shadow-[var(--shadow-warm)]">
              <img src={aboutImg} alt="EquiRise consultant" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden max-w-[16rem] rounded-2xl bg-green-dark p-6 text-ivory shadow-[var(--shadow-soft)] md:block">
              <p className="text-sm leading-snug">
                “Strong leaders build strong institutions, and strong institutions create stronger communities.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-4 display-lg">A strategic partner for organizations seeking to lead with purpose.</h2>
            <a
              href="/equirise company profile.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-green-dark px-6 py-3 text-sm font-semibold text-white transition hover:bg-green"
            >
              <Download className="h-4 w-4" /> Download company profile
            </a>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-foreground/80 lg:col-span-7">
            <p>
              We work with governments, development partners, corporate organizations, financial institutions,
              educational institutions, NGOs, and community-based organizations to address complex organizational and
              development challenges through practical, evidence-based solutions.
            </p>
            <p>
              Our expertise spans leadership development, governance and institutional strengthening, gender equality
              and social inclusion, organizational transformation, stakeholder engagement, and community development. We
              combine strategic thinking with practical implementation to help clients build organizations that are
              resilient, inclusive, and future-ready.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {serviceAreas.map((s) => (
                <a
                  key={s.slug}
                  href={`/services#${s.slug}`}
                  className="rounded-full border border-green/20 bg-ivory px-4 py-2 text-sm font-semibold text-green-dark transition hover:border-green hover:bg-white"
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-[1.75rem] bg-white p-10 md:p-12">
            <p className="eyebrow">Our vision</p>
            <p className="mt-6 text-2xl font-semibold leading-snug md:text-3xl">
              To become Africa's trusted partner in inclusive leadership, institutional excellence, and sustainable
              development.
            </p>
            <p className="mt-6 text-base leading-relaxed text-foreground/70">
              We envision an Africa where organizations are led with integrity, institutions operate effectively, and
              communities benefit from inclusive and sustainable growth.
            </p>
          </div>
          <div className="flex flex-col rounded-[1.75rem] bg-green-dark p-10 text-ivory md:p-12">
            <p className="eyebrow-light">Our mission</p>
            <p className="mt-6 text-2xl font-semibold leading-snug text-ivory md:text-3xl">
              To strengthen organizations and communities through leadership development, institutional strengthening,
              gender-responsive solutions, and social impact consulting that delivers measurable and lasting results.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem]">
              <img src={communityImg} alt="EquiRise working with community partners" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow">Our story</p>
            <h2 className="mt-4 display-lg">Organizations rise further when they rise together.</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/80">
              <p>
                EquiRise began as a response to a simple but powerful idea: African organizations can achieve deeper
                impact when leadership, governance, and institutional systems work together.
              </p>
              <p>
                We started by supporting public institutions, non-profits, and private enterprises to improve
                decision-making, strengthen internal systems, and make development more inclusive. Our work grew to
                include leadership development, gender-responsive programming, procurement reform, and climate
                resilience.
              </p>
              <p>
                Our name reflects our belief that progress should be equitable: we help organizations rise together by
                creating practical solutions that centre people, strengthen institutions, and deliver sustainable
                outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">What guides us</p>
            <h2 className="mt-4 display-lg">Our core values</h2>
            <p className="mt-4 text-lg text-foreground/70">
              The standards we uphold in every engagement.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.t} className="rounded-[1.35rem] bg-white p-8 transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-green/10 text-green-dark">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{v.t}</h3>
                <p className="mt-3 text-base leading-relaxed text-foreground/70">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section id="why-choose-us" className="scroll-mt-32 py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">Why choose us</p>
              <h2 className="mt-4 display-lg">Why clients choose EquiRise</h2>
            </div>
            <p className="text-lg text-foreground/70 lg:col-span-5">
              We work across government, development, corporate and community sectors.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((f, i) => (
              <div key={f.t} className="flex flex-col rounded-[1.35rem] border border-border p-7">
                <span className="text-4xl font-semibold text-green">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-lg font-semibold">{f.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">{f.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-3 rounded-[1.35rem] bg-stone/60 p-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => (
              <p key={ind.name} className="text-sm font-semibold text-green-dark">
                {ind.name}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="our-team" className="scroll-mt-32 bg-ivory py-20 md:py-28">
        <div className="container-x">
          <p className="eyebrow">Our team</p>
          <h2 className="mt-4 display-lg">The consultants behind EquiRise</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {team.map((m) => (
              <Link key={m.href} to={m.href} className="group flex flex-col overflow-hidden rounded-[1.35rem] bg-white">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={m.image}
                    alt={m.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-semibold leading-snug group-hover:text-green">{m.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-snug text-foreground/70">{m.role}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-green">
                    View profile <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship platforms */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <p className="eyebrow">Beyond consulting</p>
          <h2 className="mt-4 max-w-3xl display-lg">Our flagship platforms</h2>
          <p className="mt-4 max-w-2xl text-lg text-foreground/70">
            EquiRise convenes two annual platforms that advance women's leadership, recognition and influence.
          </p>
          <div className="mt-10">
            <FlagshipCards />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 md:pb-28">
        <div className="container-x">
          <div className="flex flex-col gap-8 rounded-[1.75rem] bg-green-dark p-10 text-ivory md:p-14 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow-light">Work with us</p>
              <h2 className="mt-4 max-w-2xl display-lg text-ivory">Have a challenge worth walking through together?</h2>
            </div>
            <button
              type="button"
              onClick={() => setConsultationOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber px-7 py-4 text-sm font-bold text-green-dark transition hover:brightness-105"
            >
              Start a conversation <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-stone/60 py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Frequently asked</p>
            <h2 className="mt-4 display-lg">Questions we hear often.</h2>
            <p className="mt-6 leading-relaxed text-foreground/70">
              Still curious?{" "}
              <Link to="/contact" className="font-semibold text-green hover:underline">
                Send us a note
              </Link>{" "}
              and we'll reply within one working day.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {faqs.map((faq, index) => (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                    aria-expanded={faqOpen === index}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-lg font-semibold text-foreground">{faq.q}</span>
                    {faqOpen === index ? (
                      <Minus className="h-5 w-5 shrink-0 text-green" />
                    ) : (
                      <Plus className="h-5 w-5 shrink-0 text-green" />
                    )}
                  </button>
                  {faqOpen === index && <div className="-mt-2 max-w-2xl pb-6 leading-relaxed text-foreground/70">{faq.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ConsultationForm open={consultationOpen} onOpenChange={setConsultationOpen} />
    </>
  );
}
