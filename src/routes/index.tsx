import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  Menu,
  X,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  Shield,
  Scale,
  Users,
  Flame,
  HandHeart,
  Award,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import logoAsset from "@/assets/yrn-logo.png.asset.json";
import g1 from "@/assets/IMG_8437.jpg.asset.json";
import g2 from "@/assets/IMG_8486.jpg.asset.json";
import g3 from "@/assets/IMG_8445.jpg.asset.json";
import g4 from "@/assets/IMG_8452.jpg.asset.json";
import g5 from "@/assets/IMG_8482.jpg.asset.json";
import g6 from "@/assets/IMG_8439.jpg.asset.json";
import g7 from "@/assets/IMG_8464.jpg.asset.json";
import g8 from "@/assets/IMG_8436.jpg.asset.json";
import heroBg from "@/assets/hero-bg.jpg.asset.json";
import founderImg from "@/assets/IMG_8486-2.jpg.asset.json";

const GALLERY = [
  { src: g1.url, alt: "YRN team at the Youth Power Shift Symposium" },
  { src: g2.url, alt: "Speaker addressing the symposium" },
  { src: g3.url, alt: "Facilitator engaging participants" },
  { src: g4.url, alt: "Symposium audience at University of Abuja" },
  { src: g5.url, alt: "Participants raising hands during civic dialogue" },
  { src: g6.url, alt: "YRN team with partners" },
  { src: g7.url, alt: "Participants taking notes" },
  { src: g8.url, alt: "Attendee at the symposium backdrop" },
];

const EMAIL = "youthrisenetwork2@gmail.com";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Youth Rise Network | Rise. Act. Change." },
      {
        name: "description",
        content:
          "Youth Rise Network is a youth-led, nonpartisan civic organisation in Nigeria advancing civic education, democratic participation, public accountability, human rights, research and community action.",
      },
      { property: "og:title", content: "Youth Rise Network | Rise. Act. Change." },
      {
        property: "og:description",
        content:
          "A youth-led, nonpartisan civic organisation advancing civic education, democratic participation, public accountability, human rights, research and community action.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: YRNHome,
});

const SOCIALS = [
  { name: "Facebook", href: "https://www.facebook.com/share/1DuKMo7SFR/", Icon: Facebook },
  { name: "Instagram", href: "https://www.instagram.com/youthrisenetwork", Icon: Instagram },
  { name: "X (Twitter)", href: "https://x.com/youthrisenetwrk", Icon: Twitter },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@youthrisenetwork",
    Icon: (props: { className?: string }) => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={props.className} aria-hidden>
        <path d="M16.5 2h-2.9v13.6a3.1 3.1 0 1 1-3.1-3.1c.32 0 .63.05.92.14V9.6a6.1 6.1 0 1 0 5.18 6.04V8.46a7.5 7.5 0 0 0 4.4 1.42V6.96a4.5 4.5 0 0 1-4.5-4.5V2Z" />
      </svg>
    ),
  },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/youth-rise-network/", Icon: Linkedin },
  { name: "YouTube", href: "https://www.youtube.com/@YouthRiseNetwork", Icon: Youtube },
];

const VALUES = [
  {
    name: "Courage",
    desc: "We speak truth to power, even when it is uncomfortable. We do not soften our positions to protect the comfortable or avoid conflict with those who benefit from the status quo. Civic change has never come without courage, and we will not pretend otherwise.",
    Icon: Flame,
  },
  {
    name: "Solidarity",
    desc: "We rise together, not alone. Our strength is collective. We do not compete with fellow advocates; we amplify them. Every young person who joins this movement makes it stronger, and we are committed to making space for every voice that belongs here.",
    Icon: HandHeart,
  },
  {
    name: "Accountability",
    desc: "We hold governments, institutions, and public officials to account. But we also hold ourselves to the same standard. YRN does not preach what it does not practice. Our credibility begins with our own consistency.",
    Icon: CheckCircle2,
  },
  {
    name: "Hope",
    desc: "We are builders, not just critics. Our critique always carries a constructive direction. We believe Nigeria, and Africa, will be better, not as a wish, but as a conviction we work toward every single day.",
    Icon: Sparkles,
  },
  {
    name: "Justice & Equity",
    desc: "Rights mean nothing without fairness in how they are applied. We advocate not just for legal protections, but for the equitable systems that make those protections real, for every young person, regardless of where they come from or who they are.",
    Icon: Scale,
  },
  {
    name: "Integrity",
    desc: "We hold others accountable only because we hold ourselves to the same standard first. There is no shortcut here. YRN's credibility rests entirely on the consistency between what we say and what we do.",
    Icon: Award,
  },
];

const PILLARS = [
  {
    n: "01",
    title: "Youth Participation & Civic Engagement",
    body: "Equipping young people with civic tools, democratic knowledge, and community, so that participation is not just possible, but practised.",
    Icon: Users,
  },
  {
    n: "02",
    title: "Government Accountability",
    body: "Tracking promises, exposing failures, and building a generation that refuses to normalise impunity in public institutions.",
    Icon: Shield,
  },
  {
    n: "03",
    title: "Human Rights & Access to Justice",
    body: "Advocating for the protection of fundamental rights and ensuring every young person knows their rights — and how to defend them.",
    Icon: Scale,
  },
];

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Impact", href: "#impact" },
  { label: "Our Work", href: "#programmes" },
  { label: "Research", href: "#research" },
  { label: "Updates", href: "#news" },
  { label: "Get Involved", href: "#involved" },
  { label: "Contact", href: "#contact" },
];

function YRNHome() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowTop(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="font-body text-[var(--ink)]">
      {/* NAV */}
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all ${
          scrolled ? "bg-white shadow-[0_2px_20px_rgba(0,0,0,0.06)]" : "bg-white/95 backdrop-blur"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top" className="flex items-center" aria-label="Youth Rise Network — Home">
            <img src={logoAsset.url} alt="Youth Rise Network" className="h-10 w-auto md:h-12" />
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--rise)]"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[var(--rise)] transition-all group-hover:w-full" />
              </a>
            ))}
            <a
              href="#involved"
              className="rounded-full bg-[var(--rise)] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              Join
            </a>
          </nav>
          <button
            className="md:hidden text-[var(--ground)]"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        {open && (
          <div className="border-t border-black/5 bg-white md:hidden">
            <div className="flex flex-col px-5 py-4">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-black/5 py-3 text-base font-medium text-[var(--ink)] hover:text-[var(--rise)]"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#involved"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-[var(--rise)] px-5 py-3 text-center text-sm font-semibold text-white"
              >
                Join the Movement
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section
        id="top"
        className="relative flex min-h-screen items-center overflow-hidden bg-[var(--ground)] text-white"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg.url})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--ground)]/90 via-[var(--ground)]/80 to-black/85" aria-hidden />
        <div className="absolute inset-0 network-pattern opacity-30" />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[var(--rise)] opacity-20 blur-3xl slow-float" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[var(--hope)] opacity-15 blur-3xl slow-float" style={{ animationDelay: "2s" }} />

        <div className="relative mx-auto w-full max-w-7xl px-5 pt-32 pb-24 lg:px-8">
          <div className="max-w-4xl">
            <div className="rise-in-1 mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[var(--rise)] animate-pulse" />
              Founded in Nigeria · Built for Africa
            </div>
            <h1 className="rise-in-2 font-display text-[40px] font-extrabold leading-[1.02] tracking-tight md:text-[64px] lg:text-[88px]">
              Building Africa's&nbsp;&nbsp; <br className="hidden sm:block" />
              <span className="text-[var(--hope)]">Civic Generation.</span>
            </h1>
            <p className="rise-in-3 mt-6 max-w-2xl text-[20px] font-medium leading-snug text-[var(--hope)] md:text-[22px]">
              Youth Rise Network is building a generation of informed citizens, courageous leaders, and active changemakers committed to democratic governance, civic participation, and social impact.
            </p>
            <p className="rise-in-3 mt-4 max-w-2xl text-base text-white/85 md:text-lg">
              Rise. Act. Change.
            </p>
            <div className="rise-in-4 mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#involved"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--rise)] px-7 py-4 text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgba(255,159,28,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_15px_40px_-10px_rgba(255,159,28,0.8)]"
              >
                Join the Movement
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-white hover:text-[var(--ground)]"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
        <a
          href="#about"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 transition-colors hover:text-[var(--rise)]"
          aria-label="Scroll down"
        >
          <ArrowDown size={28} className="animate-bounce" />
        </a>
      </section>

      {/* WHO WE ARE */}
      <section id="about" className="bg-[var(--warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionLabel>Who We Are</SectionLabel>
          <div className="mt-6 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div>
              <h2 className="font-display text-4xl font-extrabold leading-[1.05] text-[var(--ground)] md:text-5xl lg:text-6xl">
                We Are Youth Rise Network
              </h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--ink)] md:text-lg">
                <p>
                  Youth Rise Network (YRN) is a youth-led, nonpartisan civic organisation founded in Nigeria and built
                  for Africa. Our work spans democratic participation, governance and public accountability, human
                  rights and civic freedoms, civic education, youth leadership, and community engagement.
                </p>
                <p>
                  We are the generation that has watched governance fail in plain sight. We have felt the weight of
                  rights unprotected, votes uncounted, and voices deliberately silenced. We have decided, with
                  intention, that enough is enough.
                </p>
                <p>
                We are not a political party. We are a nonpartisan civic project, building a generation that shows up
                in democratic life and community action. Through civic education, public engagement, research, policy
                engagement, and community action, we work toward an Africa young people help shape.
                </p>
                <p>
                  We started in Nigeria because that is where the urgency is real and where the work begins. But our
                  vision does not stop at any border. The challenges of governance, accountability, and human rights
                  are pan-African, and so is our movement.
                </p>
                <p className="font-semibold text-[var(--ground)]">
                  This is who we are. This is why we exist.
                </p>
              </div>

            </div>
            <div className="relative flex items-center">
              <div className="relative w-full">
                <div className="absolute -left-3 top-0 h-full w-1 bg-[var(--rise)]" />
                <blockquote className="pl-8">
                  <p className="font-display text-4xl font-extrabold leading-[1.05] text-[var(--rise)] md:text-5xl lg:text-6xl">
                    "Rise Together. <br />
                    Lead Change."
                  </p>
                  <footer className="mt-6 text-xs font-semibold uppercase tracking-widest text-[var(--ground)]">
                    — The YRN Manifesto
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="bg-[var(--ground)] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionLabel light>Our Compass</SectionLabel>
          <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] md:text-5xl">
            Mission &amp; Vision
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
            {[
              {
                tag: "Mission",
                body: "To mobilise young people as active agents of democratic change — building civic knowledge, demanding accountability, and advancing human rights across Africa and beyond.",
              },
              {
                tag: "Vision",
                body: "A continent where every young person actively participates in shaping governance, holds power accountable, and enjoys full protection of human rights and access to justice,\u00a0 building an equitable and thriving Africa.",
              },
            ].map((c, i) => (
              <div
                key={c.tag}
                data-reveal
                data-reveal-delay={i + 1}
                className="group relative overflow-hidden rounded-2xl bg-[var(--ground-soft)] p-8 transition-transform hover:-translate-y-1 md:p-10"
              >
                <div className="absolute top-0 left-0 h-1.5 w-full bg-[var(--rise)]" />
                <div className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--hope)]">
                  <span className="h-px w-8 bg-[var(--hope)]" /> {c.tag}
                </div>
                <p className="font-display text-xl font-semibold leading-snug md:text-2xl">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="bg-[var(--warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionLabel>What We Stand For</SectionLabel>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] text-[var(--ground)] md:text-5xl">
            Three pillars. One generation.
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
            {PILLARS.map((p, i) => (
              <div
                key={p.n}
                data-reveal
                data-reveal-delay={i + 1}
                className="group relative flex flex-col rounded-2xl border border-[var(--ground)]/10 bg-white p-8 transition-all hover:-translate-y-1 hover:border-[var(--rise)] hover:shadow-xl"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--rise)]/10 text-[var(--rise)]">
                    <p.Icon size={26} strokeWidth={2.2} />
                  </div>
                  <span className="font-display text-3xl font-extrabold text-[var(--rise)]/30">{p.n}</span>
                </div>
                <h3 className="font-display text-xl font-extrabold leading-tight text-[var(--ground)]">{p.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink)]/80">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* IMPACT NUMBERS */}
      <section id="impact" className="bg-[var(--rise)] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center">
            <h2 data-reveal className="font-display text-4xl font-extrabold leading-[1.05] md:text-5xl">
              Our Impact So Far
            </h2>
            <p data-reveal data-reveal-delay="1" className="mx-auto mt-4 max-w-2xl text-base font-light text-white/90 md:text-lg">
              Since April 2026, YRN has convened civic education and dialogue initiatives on democratic participation,
              governance, accountability, and human rights. These figures describe specific programme activity—not
              organisation-wide reach.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
            {[
              { n: "≈60", label: "Youth PowerShift Symposium participants (in person)" },
              { n: "50+", label: "Founding Fireside Chat participants" },
              { n: "3", label: "Dated programme events" },
              { n: "4", label: "Named programmes and initiatives" },
            ].map((s, i) => (
              <div
                key={s.label}
                data-reveal
                data-reveal-delay={(i % 4) + 1}
                className="rounded-2xl border-b-2 border-[var(--hope)] bg-white/10 p-6 text-center backdrop-blur-sm transition-transform hover:-translate-y-1 md:p-8"
              >
                <div className="font-display text-4xl font-extrabold text-white md:text-6xl">{s.n}</div>
                <div className="mt-3 text-xs font-semibold uppercase tracking-widest text-white md:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
          <p data-reveal className="mt-10 text-center text-sm italic text-white/80">
            Founded in April 2026. Growing every day.
          </p>
        </div>
      </section>

      {/* OUR PROGRAMMES */}
      <section id="programmes" className="bg-[var(--warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionLabel>What We Do</SectionLabel>
          <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] text-[var(--ground)] md:text-5xl">
            Our Programmes
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--ink)]/75 md:text-lg">
            YRN combines civic education, public engagement, research, policy engagement, and community action. The
            records below distinguish completed sessions from initiatives without published activity figures.
          </p>
          <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-8">
            {[
              {
                name: "Youth PowerShift Symposium",
                badge: "FLAGSHIP · COMPLETED",
                badgeStyle: "bg-[var(--rise)] text-white",
                desc: "A flagship youth civic engagement programme focused on democratic participation, governance, and youth engagement. Held on 25 June 2026 at the University of Abuja; approximately 60 participants attended in person.",
                collaborators: ["Hope Behind Bars Africa", "Royal Norwegian Embassy in Nigeria"],
              },
              {
                name: "Founding Fireside Chat",
                badge: "INAUGURAL SESSION · COMPLETED",
                badgeStyle: "bg-[var(--ground)] text-white",
                desc: "An early initiative creating space for conversations about governance, citizenship, and civic participation. The virtual session was held on 29 May 2026 and brought together more than 50 young Nigerians.",
                collaborators: [],
              },
              {
                name: "Rise Dialogues",
                badge: "INAUGURAL SESSION HELD",
                badgeStyle: "bg-[var(--ground)] text-white",
                desc: "A platform for conversations with relevant voices on governance, democracy, accountability, and civic participation. The inaugural session was held on 14 August 2026.",
                collaborators: [],
              },
              {
                name: "Accountability Watch",
                badge: "INITIATIVE",
                badgeStyle: "bg-[var(--hope)] text-[var(--ink)]",
                desc: "An initiative developed to promote public accountability, transparency, and citizen engagement.",
                collaborators: [],
              },
            ].map((p, i) => (
              <div
                key={p.name}
                data-reveal
                data-reveal-delay={(i % 2) + 1}
                className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-1 hover:shadow-xl md:p-10"
              >
                <div className="absolute top-0 left-0 h-[3px] w-full bg-[var(--ground)]" />
                <span className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${p.badgeStyle}`}>
                  {p.badge}
                </span>
                <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight text-[var(--ground)] md:text-3xl">
                  {p.name}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink)]/75">{p.desc}</p>
                {p.collaborators.length > 0 && (
                  <div className="mt-6 border-t border-[var(--ground)]/10 pt-5">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--ground)]/60">
                      Programme collaborators
                    </p>
                    <p className="mt-2 text-sm font-medium text-[var(--ground)]">
                      {p.collaborators.join(" · ")}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESEARCH & PUBLICATIONS */}
      <section id="research" className="bg-[var(--warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionLabel>Evidence &amp; Policy</SectionLabel>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] text-[var(--ground)] md:text-5xl">
            Research &amp; Publications
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--ink)]/75 md:text-lg">
            YRN’s work includes research and policy engagement. This section features material with confirmed
            organisational attribution; no publication is listed without an established connection to YRN.
          </p>
          <article data-reveal className="mt-10 rounded-2xl border border-[var(--ground)]/10 bg-white p-7 shadow-[0_4px_20px_rgba(0,0,0,0.05)] md:p-10">
            <span className="inline-flex w-fit items-center rounded-full bg-[var(--rise)] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
              Policy Brief · YRN Endorsed
            </span>
            <h3 className="mt-5 max-w-4xl font-display text-2xl font-extrabold leading-tight text-[var(--ground)] md:text-3xl">
              From Findings to Consequences: Strengthening Public Accountability in Nigeria Through Institutional
              Reform, Transparency and Civic Protection
            </h3>
            <p className="mt-4 text-sm font-semibold text-[var(--ground)]">
              Authored by Temitayo Akinfe, Founder and Executive Director of Youth Rise Network
            </p>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[var(--ink)]/75">
              The brief addresses how institutional reform, transparency, and civic protection can strengthen public
              accountability in Nigeria.
            </p>
          </article>
        </div>
      </section>

      {/* UPDATES / INSIGHTS */}
      <section id="news" className="bg-[var(--ground)] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[var(--hope)]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--hope)]">
              News &amp; Insights
            </span>
          </div>
          <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] md:text-5xl">
            Programme Updates &amp; Reflections
          </h2>
          <p className="mt-5 max-w-2xl text-base text-white/80 md:text-lg">
            Documented programme activity and perspectives on civic participation, governance, and accountability.
          </p>
          <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
            {[
              {
                tag: "EVENT RECAP",
                tagStyle: "bg-[var(--ground)] text-white border border-[var(--ground)]",
                title: "Youth PowerShift Symposium — 25 June 2026",
                excerpt:
                  "Approximately 55 people attended in person at the University of Abuja for YRN’s flagship youth civic engagement programme on democratic participation, governance, and youth engagement.",
              },
              {
                tag: "CIVIC DIALOGUE",
                tagStyle: "bg-[var(--rise)] text-white",
                title: "The Founding Fireside Chat — Is the Nigerian Political Space Built for Young People?",
                excerpt:
                  "More than 20 young Nigerians joined the virtual session on 29 May 2026 for a conversation about governance, citizenship, and civic participation.",
              },
              {
                tag: "CIVIC DIALOGUE",
                tagStyle: "bg-[var(--hope)] text-[var(--ink)]",
                title: "Rise Dialogues — Inaugural Session",
                excerpt:
                  "The first Rise Dialogues session was held on 14 August 2026, creating a platform for conversations with relevant voices on governance, democracy, accountability, and civic participation.",
              },
            ].map((c, i) => (
              <article
                key={c.title}
                data-reveal
                data-reveal-delay={(i % 3) + 1}
                className="group flex flex-col rounded-2xl bg-white p-7 text-[var(--ink)] shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-1 hover:shadow-2xl"
              >
                <span className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${c.tagStyle}`}>
                  {c.tag}
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold leading-tight text-[var(--ground)]">
                  {c.title}
                </h3>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[var(--ink)]/75">{c.excerpt}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center gap-4 text-center">
            <p className="text-sm text-white/70">
              Follow YRN’s social channels for organisational updates and civic insights.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[var(--rise)] hover:bg-[var(--rise)]"
                >
                  <s.Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT THE FOUNDER */}
      <section className="bg-[var(--warm)] py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div data-reveal className="order-1 lg:order-none">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border-4 border-[var(--rise)] bg-gradient-to-br from-[var(--ground)] to-[var(--ground-soft)] shadow-xl">
                <img
                  src={founderImg.url}
                  alt="Temitayo Akinfe — Founder and Executive Director of Youth Rise Network"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/40 p-4 text-center text-xs font-semibold uppercase tracking-widest text-white backdrop-blur">
                  Temitayo Akinfe
                </div>
              </div>
            </div>
            <div data-reveal data-reveal-delay="1">
              <SectionLabel>Meet the Founder</SectionLabel>
              <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] text-[var(--ground)] md:text-5xl">
                Temitayo Akinfe
              </h2>
              <p className="mt-3 text-base text-[var(--ink)]/60 md:text-lg">
                Founder &amp; Executive Director, Youth Rise Network
              </p>
              <div className="mt-5 h-px w-16 bg-[var(--rise)]" />
              <div className="mt-6 space-y-4 text-[15px] text-[var(--ink)]/80" style={{ lineHeight: 1.7 }}>
                <p>
                  Temitayo Akinfe is a Nigerian civic advocate, researcher and communications professional, and the
                  Founder and Executive Director of Youth Rise Network (YRN), a youth-led organisation advancing
                  democratic participation, good governance, public accountability and human rights.
                </p>
                <p>
                  His commitment to civic engagement and institutional accountability is informed by years of student
                  leadership, youth mobilisation and community engagement. During his undergraduate years at Obafemi
                  Awolowo University, he served as Class Representative for six consecutive years, representing students
                  and advocating for their welfare. He subsequently served as President of the NYSC Educational
                  Development Group in Egor Zone, Edo State, where he led educational and civic engagement initiatives
                  involving young people.
                </p>
                <p>
                  Through Youth Rise Network, Temitayo leads efforts to create opportunities for young Nigerians to
                  engage meaningfully with governance and democratic processes. His work includes developing civic
                  education initiatives, convening public dialogues, promoting youth participation and advancing
                  conversations around transparency and institutional accountability.
                </p>
                <p>
                  He is also interested in governance research and evidence-based policy advocacy. His published policy
                  brief, <em>From Findings to Consequences: Strengthening Public Accountability in Nigeria Through
                  Institutional Reform, Transparency and Civic Protection</em>, examines institutional and structural
                  approaches to strengthening public accountability in Nigeria.
                </p>
                <p>
                  Professionally, Temitayo has experience in strategic communications, content development, research
                  and digital engagement. He brings these complementary skills to his work in civic advocacy,
                  organisational development and public engagement.
                </p>
                <p>
                  His leadership and development experience includes the Civic Influencers Fellowship by Hope Behind
                  Bars Africa and the Royal Norwegian Embassy, the PowerShift Africa C3 programme, and the United
                  Nations SDSN Youth Nigeria SDGs Advocates Programme, among other leadership and development
                  initiatives.
                </p>
                <p>
                  Through his work, he is committed to building a generation of informed, responsible and engaged
                  citizens capable of contributing to accountable institutions and a more democratic and equitable
                  society.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-[var(--ink)] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionLabel light>Our Values</SectionLabel>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] md:text-5xl">
            Six commitments we live by.
          </h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <div
                key={v.name}
                data-reveal
                data-reveal-delay={(i % 3) + 1}
                className="group relative bg-[var(--ink)] p-8 transition-colors hover:bg-white/5"
              >
                <div className="absolute left-0 top-6 bottom-6 w-1 bg-[var(--rise)]" />
                <div className="pl-4">
                  <div className="mb-3 flex items-center gap-3">
                    <v.Icon size={22} className="text-[var(--rise)]" strokeWidth={2.2} />
                    <h3 className="font-display text-xl font-extrabold text-white">{v.name}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--muted-ink)]">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="bg-[var(--ink)] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionLabel light>In the Room</SectionLabel>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] md:text-5xl">
              Youth Power Shift Symposium.
            </h2>
            <p className="max-w-md text-base text-white/75">
              Moments from the Symposium at the University of Abuja — civic dialogue, in real rooms, with real young people.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {GALLERY.map((img, i) => (
              <div
                key={img.src}
                data-reveal
                data-reveal-delay={(i % 4) + 1}
                className={`group relative overflow-hidden rounded-xl bg-white/5 ${
                  i === 0 || i === 5 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[var(--ink)] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
          <div data-reveal className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[var(--hope)]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--hope)]">
              Stay Connected
            </span>
            <span className="h-px w-10 bg-[var(--hope)]" />
          </div>
          <h2 data-reveal data-reveal-delay="1" className="mt-6 font-display text-4xl font-extrabold leading-[1.05] md:text-5xl">
            Never Miss What Matters
          </h2>
          <p data-reveal data-reveal-delay="2" className="mx-auto mt-5 max-w-xl text-base text-[var(--muted-ink)] md:text-lg">
            Join the YRN community. Get civic updates, event invitations, and accountability content — straight to your inbox.
          </p>
          <ul data-reveal data-reveal-delay="3" className="mx-auto mt-8 flex max-w-md flex-col gap-3 text-left text-sm text-white/85">
            {[
              "Monthly civic updates and accountability content",
              "Early access to YRN events and programmes",
              "Community stories and civic action opportunities",
            ].map((v) => (
              <li key={v} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--rise)]" />
                <span>{v}</span>
              </li>
            ))}
          </ul>
          <form
            data-reveal
            data-reveal-delay="4"
            className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.elements.namedItem("email") as HTMLInputElement | null;
              const email = input?.value ?? "";
              if (email) {
                window.location.href = `mailto:${EMAIL}?subject=Newsletter%20Signup&body=Subscribe%20me:%20${encodeURIComponent(email)}`;
              }
            }}
          >
            <input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="flex-1 rounded-full bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[var(--rise)]"
            />
            <button
              type="submit"
              className="rounded-full bg-[var(--rise)] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-4 text-xs text-white/50">
            No spam. Just civic action. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* GET INVOLVED */}
      <section id="involved" className="relative overflow-hidden bg-[var(--rise)] py-24 text-white lg:py-32">
        <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-5xl font-extrabold leading-[1.02] md:text-6xl lg:text-7xl">
              Ready to Rise?
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/90 md:text-xl">
              Follow us, join our community, or partner with us. The movement needs you.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
            <ActionCard title="Follow Us" desc="Six platforms. One voice. @YouthRiseNetwork everywhere.">
              <div className="flex flex-wrap gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--rise)] transition-transform hover:scale-110"
                  >
                    <s.Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </ActionCard>

            <ActionCard title="Join the Community" desc="Get civic updates, event invites, and call-to-actions.">
              <form
                className="flex flex-col gap-3 sm:flex-row"
                onSubmit={(e) => {
                  e.preventDefault();
                  const input = (e.currentTarget.elements.namedItem("email") as HTMLInputElement | null);
                  const email = input?.value ?? "";
                  if (email) {
                    window.location.href = `mailto:${EMAIL}?subject=Join%20YRN%20Community&body=Subscribe%20me:%20${encodeURIComponent(email)}`;
                  }
                }}
              >
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="flex-1 rounded-full bg-white px-5 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--ground)]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[var(--ground)] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
                >
                  Subscribe
                </button>
              </form>
            </ActionCard>

            <ActionCard title="Partner With Us" desc="Funders, civic orgs, universities — let's build together.">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ground)] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
              >
                Get in Touch <ArrowRight size={16} />
              </a>
            </ActionCard>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[var(--ground)] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <SectionLabel light>Contact</SectionLabel>
              <h2 className="mt-6 font-display text-5xl font-extrabold leading-[1.02] md:text-6xl">
                Get In Touch
              </h2>
              <p className="mt-6 text-base text-white/85 md:text-lg">
                Have a question, an idea, or a proposal? Send us a message — we read everything.
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-8 inline-flex items-center gap-3 text-[var(--hope)] hover:text-[var(--rise)]"
              >
                <Mail size={20} />
                <span className="font-semibold">{EMAIL}</span>
              </a>
              <div className="mt-10">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--hope)]">Follow</p>
                <div className="flex flex-wrap gap-3">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.name}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[var(--rise)] hover:bg-[var(--rise)] hover:text-white"
                    >
                      <s.Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t-4 border-[var(--rise)] bg-[var(--ink)] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 lg:px-8">
          <div>
            <img src={logoAsset.url} alt="Youth Rise Network" className="h-12 w-auto brightness-0 invert-0" style={{ filter: "brightness(0) saturate(100%) invert(67%) sepia(72%) saturate(1654%) hue-rotate(360deg) brightness(101%) contrast(101%)" }} />
            <p className="mt-4 max-w-xs text-sm text-white/70">
              Rise. Act. Change.
            </p>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--hope)]">Quick Links</p>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/80 hover:text-[var(--rise)]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--hope)]">Social</p>
            <div className="flex flex-wrap gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[var(--rise)]"
                >
                  <s.Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-5 py-6 text-xs text-white/60 lg:px-8">
            © 2026 Youth Rise Network. All rights reserved.
          </div>
        </div>
      </footer>

      {/* BACK TO TOP */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ground)] text-[var(--rise)] shadow-[0_10px_30px_-8px_rgba(0,65,25,0.7)] transition-all hover:scale-110 ${
          showTop ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4"
        }`}
      >
        <ArrowUp size={22} />
      </button>
    </div>
  );
}

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`h-px w-10 ${light ? "bg-[var(--rise)]" : "bg-[var(--rise)]"}`} />
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--rise)]">{children}</span>
    </div>
  );
}

function ActionCard({
  title,
  desc,
  children,
}: {
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div data-reveal className="flex flex-col rounded-2xl bg-white/10 p-7 backdrop-blur-sm">
      <h3 className="font-display text-xl font-extrabold text-white">{title}</h3>
      <p className="mt-2 text-sm text-white/85">{desc}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `From: ${name} <${email}>%0D%0A%0D%0A${encodeURIComponent(message)}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `YRN site message from ${name}`,
    )}&body=${body}`;
    setSent(true);
    form.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[var(--ground-soft)] p-6 md:p-8"
    >
      <div className="grid gap-5">
        <Field label="Name" name="name" type="text" required />
        <Field label="Email" name="email" type="email" required />
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-[var(--hope)]">
            Message
          </label>
          <textarea
            name="message"
            rows={5}
            required
            className="w-full rounded-xl border border-white/15 bg-[var(--ground)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--rise)] focus:outline-none"
            placeholder="Tell us what's on your mind…"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--rise)] px-7 py-4 text-base font-semibold text-white shadow-[0_10px_30px_-10px_rgba(255,159,28,0.5)] transition-transform hover:-translate-y-0.5"
        >
          Send Message <ArrowRight size={18} />
        </button>
        {sent && (
          <p className="text-sm text-[var(--hope)]">Opening your email app — thanks for reaching out.</p>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-[var(--hope)]">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-white/15 bg-[var(--ground)] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--rise)] focus:outline-none"
      />
    </div>
  );
}
