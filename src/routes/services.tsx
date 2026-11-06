import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Sparkles, Target } from "lucide-react";
import { industries, methodology, serviceAreas, serviceImages } from "@/lib/content";
import { ConsultationForm } from "@/components/ConsultationForm";
import heroImg from "@/assets/hero.jpg";

const serviceCopies = {
  "leadership-organizational-development": {
    subtitle: "Developing Leaders. Building High-Performing Organizations.",
    intro: [
      "Leadership is the foundation of every successful organization. Strong leaders inspire confidence, create a shared vision, foster innovation, and guide organizations through periods of growth and change.",
      "At EquiRise Consulting, we help organizations build leadership capacity at every level. We believe leadership is not limited to senior executives—it should be cultivated throughout the organization to create a culture of accountability, collaboration, and continuous improvement.",
      "Our leadership and organizational development solutions help organizations strengthen their people, improve organizational culture, and enhance overall performance.",
    ],
    highlights: [
      {
        title: "Executive Leadership Development",
        description: "Strengthening senior leaders to guide strategy, culture, and performance across the organization.",
      },
      {
        title: "Emerging Leaders Programmes",
        description: "Equipping future leaders with practical skills, confidence, and the ability to lead change.",
      },
      {
        title: "Organizational Culture Transformation",
        description: "Aligning values, behaviors, and systems so teams can perform consistently and collaboratively.",
      },
      {
        title: "Change Management",
        description: "Supporting organizations through transitions with clear communication, ownership, and capacity building.",
      },
      {
        title: "Strategic Planning Facilitation",
        description: "Helping leadership teams define direction, priorities, and actionable plans that stick.",
      },
      {
        title: "Team Development & Engagement",
        description: "Improving collaboration, accountability, and employee experience across teams.",
      },
    ],
    outcomes:
      "Our programmes help organizations develop confident leaders, improve employee engagement, strengthen teamwork, enhance organizational culture, and build resilient institutions capable of adapting to change.",
  },
  "governance-institutional-strengthening": {
    subtitle: "Building Strong Institutions Through Effective Governance",
    intro: [
      "Strong governance is the foundation of organizational credibility, accountability, and long-term sustainability.",
      "Organizations with effective governance structures make better decisions, manage risks more effectively, comply with regulatory requirements, and build greater trust among stakeholders.",
      "EquiRise Consulting supports organizations in strengthening governance systems, improving institutional effectiveness, and enhancing operational excellence.",
      "We work closely with leadership teams, boards, and management to build systems that support transparency, accountability, and sustainable growth.",
    ],
    highlights: [
      {
        title: "Governance Advisory",
        description: "Building structures and processes that support sound decision-making and accountability.",
      },
      {
        title: "Board Development",
        description: "Strengthening board leadership, oversight, and strategic alignment for better institutional performance.",
      },
      {
        title: "Policy & Compliance Support",
        description: "Designing practical policies and risk systems that keep organizations resilient and trustworthy.",
      },
      {
        title: "Institutional Capacity Assessments",
        description: "Identifying strengths, gaps, and priority improvements across governance and operations.",
      },
      {
        title: "Process Improvement",
        description: "Streamlining workflows to improve efficiency, accountability, and service delivery.",
      },
      {
        title: "Risk & Performance Management",
        description: "Helping organizations manage risk, compliance, and performance with confidence.",
      },
    ],
    outcomes:
      "Our governance solutions help organizations strengthen decision-making, improve accountability, increase efficiency, and build institutions that are trusted, resilient, and prepared for future challenges.",
  },
  "gender-equality-social-inclusion": {
    subtitle: "Advancing Inclusive Organizations That Create Greater Impact",
    intro: [
      "Organizations perform better when everyone has the opportunity to contribute, participate, and lead.",
      "Gender equality and social inclusion are no longer optional—they are essential for organizational excellence, innovation, and sustainable development.",
      "EquiRise Consulting partners with organizations to integrate gender-responsive approaches into leadership, governance, workplace culture, policies, programmes, and service delivery.",
      "Our work promotes environments where women, young people, persons with disabilities, and marginalized communities are empowered to participate fully in organizational and community development.",
    ],
    highlights: [
      {
        title: "Gender Mainstreaming",
        description: "Embedding gender-responsive practices across strategies, projects, and organizational systems.",
      },
      {
        title: "Gender Policy Development",
        description: "Creating clear, practical frameworks that advance equality and inclusion.",
      },
      {
        title: "Women's Leadership Programmes",
        description: "Empowering women leaders to take on greater influence and decision-making roles.",
      },
      {
        title: "Diversity, Equity & Inclusion Strategies",
        description: "Building cultures where all voices are heard, valued, and supported.",
      },
      {
        title: "Safeguarding & Protection",
        description: "Designing safe, respectful environments for staff, stakeholders, and communities.",
      },
      {
        title: "Social Inclusion Capacity Building",
        description: "Strengthening organizations to better include marginalized groups in their work.",
      },
    ],
    outcomes:
      "Our work enables organizations to create inclusive workplaces, strengthen women’s leadership, improve organizational culture, comply with gender policies, and contribute to more equitable and sustainable development outcomes.",
  },
  "social-impact-community-climate": {
    subtitle: "Creating Shared Value Between Organizations and Communities",
    intro: [
      "Organizations are increasingly expected to create value beyond financial performance. They are called upon to contribute to stronger communities, environmental sustainability, and inclusive economic growth.",
      "EquiRise Consulting helps organizations design and implement programmes that strengthen relationships with communities while creating measurable social impact.",
      "We support organizations in developing sustainable partnerships, empowering women and youth, strengthening local livelihoods, and promoting climate resilience.",
    ],
    highlights: [
      {
        title: "Community Engagement Strategies",
        description: "Designing partnerships that build trust, ownership, and meaningful community outcomes.",
      },
      {
        title: "Stakeholder Engagement",
        description: "Strengthening dialogue and collaboration with communities and partners.",
      },
      {
        title: "Corporate Social Investment",
        description: "Aligning social investment with measurable, locally relevant impact.",
      },
      {
        title: "Climate Resilience Programmes",
        description: "Helping organizations adapt to climate-related risk and boost resilience.",
      },
      {
        title: "Livelihood & Enterprise Support",
        description: "Promoting sustainable income and opportunity for women, youth, and communities.",
      },
      {
        title: "Social Impact Assessments",
        description: "Measuring outcomes so programmes improve and deliver real value.",
      },
    ],
    outcomes:
      "Our programmes strengthen organizational reputation, improve stakeholder relationships, enhance community resilience, promote sustainable livelihoods, and create lasting social and environmental impact.",
  },
} as const;

type ServiceSlug = keyof typeof serviceCopies;

function ServiceBlock({
  service,
  copy,
  index,
}: {
  service: (typeof serviceAreas)[number];
  copy: (typeof serviceCopies)[ServiceSlug];
  index: number;
}) {
  const flip = index % 2 === 1;
  return (
    <section id={service.slug} className={`scroll-mt-32 py-20 md:py-28 ${flip ? "bg-ivory" : "bg-background"}`}>
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
              <img
                src={serviceImages[service.slug] ?? "/PNG/5.jpeg"}
                alt={service.title}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-1.5 text-sm font-bold text-green-dark">
                {service.number}
              </span>
            </div>
          </div>
          <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
            <p className="eyebrow">Practice area {service.number}</p>
            <h2 className="mt-4 display-lg">{service.title}</h2>
            <p className="mt-4 text-lg font-semibold text-green-dark">{copy.subtitle}</p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/80 md:text-lg">
              {copy.intro.slice(0, 2).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {copy.highlights.map((item) => (
            <div key={item.title} className={`rounded-[1.35rem] p-6 ${flip ? "bg-white" : "border border-border"}`}>
              <CheckCircle2 className="h-6 w-6 text-green" />
              <p className="mt-4 text-base font-semibold">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-[1.35rem] bg-green-dark p-7 text-ivory md:flex-row md:items-center">
          <Target className="h-7 w-7 shrink-0 text-amber" />
          <p className="flex-1 text-base leading-relaxed text-ivory/90">
            <span className="font-semibold text-ivory">Outcomes: </span>
            {copy.outcomes}
          </p>
        </div>
      </div>
    </section>
  );
}

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services — EquiRise Development Consulting Limited" },
      {
        name: "description",
        content:
          "Leadership & organizational development, governance & institutional strengthening, gender equality & social inclusion, and social impact & climate resilience consulting from EquiRise Development Consulting Limited.",
      },
      { name: "author", content: "EquiRise Development Consulting Limited" },
      { property: "og:title", content: "Our Services — EquiRise Development Consulting Limited" },
      {
        property: "og:description",
        content: "Practical, tailored solutions that help organizations build stronger leaders, institutions, and communities.",
      },
    ],
  }),
  component: Services,
});

function Services() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-green-dark text-ivory">
        <img src={heroImg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 gradient-hero-overlay" />
        <div className="container-x py-24 md:py-32">
          <p className="inline-flex items-center rounded-full border border-ivory/25 bg-ivory/10 px-4 py-1.5 text-sm font-semibold text-ivory">
            <Sparkles className="mr-2 h-4 w-4" /> Our Services
          </p>
          <h1 className="mt-6 max-w-3xl text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.04em] text-ivory">
            Practical, inclusive and sustainable solutions.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/80">
            Four practice areas that strengthen leadership, institutions and communities — each tailored to your context.
          </p>
          <nav className="mt-10 grid max-w-4xl gap-3 sm:grid-cols-2" aria-label="Practice areas">
            {serviceAreas.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-ivory/15 bg-ivory/10 p-4 backdrop-blur transition hover:bg-ivory/20"
              >
                <span className="text-sm font-bold text-amber">{s.number}</span>
                <span className="flex-1 text-sm font-semibold text-ivory">{s.title}</span>
                <ArrowRight className="h-4 w-4 text-ivory/70 transition group-hover:translate-x-1" />
              </a>
            ))}
          </nav>
        </div>
      </section>

      {serviceAreas.map((service, i) => (
        <ServiceBlock key={service.slug} service={service} copy={serviceCopies[service.slug as ServiceSlug]} index={i} />
      ))}

      {/* How we deliver */}
      <section className="bg-green-dark py-20 text-ivory md:py-28">
        <div className="container-x">
          <p className="eyebrow-light">How we deliver</p>
          <h2 className="mt-4 max-w-2xl display-lg text-ivory">A collaborative process, from understanding to lasting support.</h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-5">
            {methodology.map((m) => (
              <li key={m.step} className="rounded-[1.35rem] border border-ivory/10 bg-ivory/5 p-6">
                <span className="text-3xl font-semibold text-amber">{m.step}</span>
                <h3 className="mt-4 text-lg font-semibold text-ivory">{m.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/75">{m.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who we serve */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <p className="eyebrow">Who we serve</p>
          <h2 className="mt-4 display-lg">Sectors we work with</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => (
              <div key={ind.name} className="rounded-[1.35rem] border border-border p-6">
                <h3 className="text-base font-semibold leading-snug">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{ind.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 md:pb-28">
        <div className="container-x">
          <div className="flex flex-col gap-8 rounded-[1.75rem] bg-ivory p-10 md:p-14 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow">Talk to us</p>
              <h2 className="mt-4 max-w-2xl display-lg">Ready to turn strategy into sustained change?</h2>
              <p className="mt-4 max-w-xl text-lg text-foreground/70">
                Tell us about your goals and we'll shape a practical way forward. We usually respond within one working day.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setConsultationOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-green-dark px-7 py-4 text-sm font-bold text-white transition hover:bg-green"
              >
                Request a Consultation <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-green-dark px-7 py-4 text-sm font-semibold text-green-dark transition hover:bg-white"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ConsultationForm open={consultationOpen} onOpenChange={setConsultationOpen} />
    </>
  );
}
