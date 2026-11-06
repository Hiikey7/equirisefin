import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Logo } from "./Logo";
import { serviceAreas } from "@/lib/content";

type SubLink = { href: string; label: string; hint?: string };
type NavItem = { to: string; label: string; children?: SubLink[]; mega?: boolean };

const isExternal = (to: string) => to.startsWith("http");

const aboutLinks: SubLink[] = [
  { href: "/about#about-equirise", label: "About EquiRise" },
  { href: "/about#why-choose-us", label: "Why choose us" },
  { href: "/about#our-team", label: "Our team" },
];

const initiativeLinks: SubLink[] = [
  { href: "/initiatives#flagship", label: "Flagship platforms" },
  { href: "/initiatives#programmes", label: "Programmes & initiatives" },
  { href: "/initiatives#engagements", label: "Institutional engagements" },
  { href: "/initiatives#announcements", label: "Upcoming & announcements" },
  { href: "/gallery", label: "Gallery" },
];

const serviceLinks: SubLink[] = serviceAreas.map((s) => ({
  href: `/services#${s.slug}`,
  label: s.title,
  hint: s.tagline,
}));

/** Main menu — order agreed with EquiRise. "Contact Us" renders as the button on desktop. */
const nav: NavItem[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us", children: aboutLinks },
  { to: "/services", label: "Our Services", children: serviceLinks, mega: true },
  { to: "/initiatives", label: "Our Initiatives", children: initiativeLinks },
  { to: "/her-contribution", label: "Her Contribution" },
  { to: "https://www.theglobalwomenleadershipsummit.com/", label: "Global Women Leadership Summit" },
  { to: "/insights", label: "Insights & Publications" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkBase = "inline-flex items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[0.92rem] font-semibold transition-colors";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-[var(--shadow-soft)]" : "bg-background"
      }`}
      role="banner"
    >
      <div className="mx-auto flex h-28 w-[90%] max-w-[1600px] items-center justify-between gap-4 py-3">
        <Link to="/" className="shrink-0 [&_img]:h-16 xl:[&_img]:h-[4.5rem]" aria-label="EquiRise home">
          <Logo />
        </Link>

        <nav className="hidden xl:flex items-center" aria-label="Main">
          {nav.map((item) => (
            <div
              key={item.to}
              className="relative"
              onMouseEnter={() => item.children && setHovered(item.to)}
              onMouseLeave={() => setHovered(null)}
            >
              {isExternal(item.to) ? (
                <a href={item.to} target="_blank" rel="noopener noreferrer" className={`${linkBase} text-black hover:text-green`}>
                  {item.label}
                </a>
              ) : (
                <Link
                  to={item.to}
                  className={`${linkBase} text-black hover:text-green`}
                  activeProps={{ className: `${linkBase} text-green` }}
                  activeOptions={{ exact: item.to === "/" }}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3.5 w-3.5" />}
                </Link>
              )}

              {item.children && hovered === item.to && (
                <div
                  className={`absolute top-full pt-2 ${
                    item.mega ? "left-1/2 w-[min(90vw,780px)] -translate-x-1/2" : "left-0 w-64"
                  }`}
                >
                  <div
                    className={`rounded-2xl border border-border bg-card shadow-[var(--shadow-warm)] ${
                      item.mega ? "grid grid-cols-2 gap-1 p-6" : "p-2"
                    }`}
                  >
                    {item.children.map((c, i) =>
                      item.mega ? (
                        <a key={c.href} href={c.href} className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-stone">
                          <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-green/10 text-sm font-semibold text-green">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-foreground transition-colors group-hover:text-green">
                              {c.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-muted-foreground line-clamp-2">{c.hint}</span>
                          </span>
                        </a>
                      ) : (
                        <a
                          key={c.href}
                          href={c.href}
                          className="block rounded-xl px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-stone hover:text-green"
                        >
                          {c.label}
                        </a>
                      ),
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden xl:inline-flex shrink-0 items-center rounded-full bg-green-dark px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:bg-green"
        >
          Contact Us
        </Link>

        <button
          className="xl:hidden inline-flex items-center justify-center rounded-md p-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden max-h-[calc(100svh-7rem)] overflow-y-auto border-t border-border bg-background">
          <div className="container-x flex flex-col py-4">
            {nav.map((item) => (
              <MobileItem key={item.to} item={item} onNavigate={() => setOpen(false)} />
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex justify-center rounded-full bg-green-dark px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function MobileItem({ item, onNavigate }: { item: NavItem; onNavigate: () => void }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="border-b border-border/60">
      <div className="flex items-center">
        {isExternal(item.to) ? (
          <a
            href={item.to}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className="flex-1 px-3 py-3 text-base font-semibold text-black"
          >
            {item.label}
          </a>
        ) : (
          <Link to={item.to} onClick={onNavigate} className="flex-1 px-3 py-3 text-base font-semibold text-black">
            {item.label}
          </Link>
        )}
        {item.children && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={`${expanded ? "Hide" : "Show"} ${item.label} links`}
            aria-expanded={expanded}
            className="p-3"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
      {item.children && expanded && (
        <div className="mb-2 ml-4 border-l border-border pl-2">
          {item.children.map((c) => (
            <a key={c.href} href={c.href} onClick={onNavigate} className="block px-3 py-2 text-sm text-black hover:text-green">
              {c.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
