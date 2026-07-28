import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/team/salome-ayany")({
  head: () => ({
    meta: [
      { title: "Salome Ayany, CPM, CHRP-K — EquiRise Development Consulting Limited" },
      {
        name: "description",
        content:
          "Profile of Salome Ayany, Organizational Development and Operations Consultant at EquiRise Development Consulting.",
      },
    ],
  }),
  component: Profile,
});

function Profile() {
  return (
    <div>
      <section className="pt-20 md:pt-28 pb-6">
        <div className="container-x">
          <Link to="/about" className="text-sm text-muted-foreground underline">
            ← Back
          </Link>
          <h1 className="mt-4 display-xl">Salome Ayany, CPM, CHRP-K</h1>
          <p className="mt-2 text-muted-foreground">
            Organizational Development &amp; Operations Consultant | EquiRise Development Consulting
          </p>
        </div>
      </section>

      <section className="py-6">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/team/salome.png"
                alt="Salome Ayany"
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>

          <div className="lg:col-span-2 text-lg leading-relaxed">
            <h2 className="font-display text-2xl">Team profile</h2>
            <h3 className="mt-4 text-xl font-semibold">Salome Ayany, CPM, CHRP-K</h3>
            <p className="mt-2 text-muted-foreground">
              Organizational Development &amp; Operations Consultant
            </p>

            <div className="mt-6 space-y-4">
              <p>
                Salome Ayany is a seasoned Organizational Development and Operations Consultant
                with more than 24 years of professional experience in leadership, human resource
                management, organizational transformation, operations, governance, and stakeholder
                engagement.
              </p>
              <p>
                She is a Certified Private Mediator practising in Kenya and a Certified Human
                Resource Professional, CHRP(K). Salome currently serves as the Chief Operations
                Officer of Jonice Skip Trace Limited, where she provides leadership in
                organizational strategy, operational excellence, governance, policy development,
                business process improvement, and institutional growth.
              </p>
              <p>
                Her areas of expertise include leadership development, organizational design,
                change management, performance management, governance and policy, customer
                experience, capacity building, stakeholder engagement, alternative dispute
                resolution, and workplace conflict management. She has facilitated mediation
                processes involving individuals, organizations, and court-annexed matters, helping
                parties reach practical and sustainable resolutions.
              </p>
              <p>
                Salome is passionate about strengthening institutions, developing effective
                leaders, and helping organizations build resilient systems that deliver measurable
                and sustainable impact. Through EquiRise Development Consulting, she provides
                practical, people-centred, and results-driven solutions that support organizational
                growth, institutional strengthening, and positive social impact.
              </p>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <h3 className="font-semibold">Address</h3>
              <p className="mt-2 text-muted-foreground">Africa-focused consulting services</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
