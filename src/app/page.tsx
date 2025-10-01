'use client'

import { useState } from "react";
import { Camera, Instagram, Mail, MapPin, Phone, Star, PlayCircle, ArrowRight, Calendar, ShieldCheck, Sparkles, ChevronRight } from "lucide-react";

// Snap Sync Studio — Single-file React site
// Styling: TailwindCSS (assumed available). Minimal shadcn-style utility classes.
// How to use: Drop this component into a Next.js/React app (e.g., app/page.tsx or src/App.tsx) and ensure Tailwind is configured.
// Replace placeholder images/links and tweak copy as needed.

const NAV = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" }
];

const WORK = [
  { id: 1, title: "Sangeet Spark", tag: "Weddings", img: "/images/portfolio/1.jpg" },
  { id: 2, title: "City Engagement", tag: "Couples", img: "/images/portfolio/2.jpg" },
  { id: 3, title: "Golden Hour", tag: "Portraits", img: "/images/portfolio/3.jpg" },
  { id: 4, title: "Modern Product", tag: "Commercial", img: "/images/portfolio/4.jpg" },
  { id: 5, title: "Lifestyle Brand", tag: "Content", img: "/images/portfolio/5.jpg" },
  { id: 6, title: "Family Moments", tag: "Family", img: "/images/portfolio/6.jpg" }
];

const SERVICES = [
  {
    name: "Weddings & Elopements",
    blurb: "Cinematic photo + film for the big day.",
    features: ["Two shooters available", "Timeline planning", "48–72h sneak peeks"],
    price: "from $1,200",
  },
  {
    name: "Couples & Portraits",
    blurb: "Engagements, proposals, anniversaries.",
    features: ["Location scouting", "Outfit guidance", "Online gallery"],
    price: "from $300",
  },
  {
    name: "Brand & Product",
    blurb: "UGC, social content, lookbooks.",
    features: ["Shot list collaboration", "Studio or on‑location", "Licensing options"],
    price: "custom",
  },
];

const FAQS = [
  {
    q: "Do you travel?",
    a: "Absolutely. We're based in Kansas City & Chicago and travel nationwide. Travel fees are transparent and agreed up front.",
  },
  {
    q: "How are images delivered?",
    a: "Via an online gallery with high‑res downloads and print store. Turnaround varies by project; sneak peeks in 48–72h for weddings.",
  },
  {
    q: "Can we customize packages?",
    a: "Yes—everything is modular. We'll tailor coverage, deliverables, and payment schedules to fit your day and budget.",
  },
];

function SectionTitle({ eyebrow, title, desc }: { eyebrow?: string; title: string; desc?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <div className="mb-2 inline-block rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-neutral-600">{eyebrow}</div>}
      <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{title}</h2>
      {desc && <p className="mt-3 text-neutral-600">{desc}</p>}
    </div>
  );
}

function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200/60 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white"><Camera size={18} /></div>
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-wide">Snap Sync Studio</span>
            <span className="block text-[11px] text-neutral-500">Snap. Sync. Smile.</span>
          </div>
        </a>
        <nav className="hidden gap-7 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-neutral-700 transition hover:text-black">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:shadow-md">
            <Calendar size={16} /> Book a shoot
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="rounded-lg p-2 md:hidden" aria-label="Toggle menu">
          <ChevronRight className={`transition ${open ? "rotate-90" : "-rotate-90"}`} />
        </button>
      </div>
      {open && (
        <div className="border-t border-neutral-200 bg-white md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-3">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="py-2 text-sm text-neutral-800" onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
            <a href="#contact" className="mt-2 inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white">
              <Calendar size={16} /> Book a shoot
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-neutral-600 shadow-sm">
            <Sparkles size={14} /> Kansas City • Chicago • Destination
          </div>
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
            Story‑driven photography & film for real moments.
          </h1>
          <p className="mt-4 max-w-xl text-neutral-600">
            We craft clean, timeless visuals—so you can relive the feels. Weddings, couples, and brand stories with a luxe yet down‑to‑earth approach.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#portfolio" className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:shadow-md">
              <PlayCircle size={16} /> View portfolio
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 hover:border-neutral-800">
              <Calendar size={16} /> Get availability
            </a>
          </div>
          <div className="mt-6 flex items-center gap-2 text-xs text-neutral-500">
            <ShieldCheck size={14} /> 100+ shoots • Fast delivery • Clear pricing
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl bg-neutral-200 shadow-2xl">
            {/* Replace with a hero image */}
            <img src="/images/hero.jpg" alt="Featured work" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="bg-white py-16 md:py-24">
      <SectionTitle eyebrow="Portfolio" title="Recent work" desc="A small selection—see more on Instagram." />
      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:grid-cols-3">
        {WORK.map((w) => (
          <a key={w.id} href="#" className="group relative overflow-hidden rounded-2xl bg-neutral-100 shadow-sm">
            <img src={w.img} alt={w.title} className="h-80 w-full object-cover transition duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition group-hover:opacity-100" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white opacity-0 transition group-hover:opacity-100">
              <div>
                <p className="text-xs uppercase tracking-wide text-white/80">{w.tag}</p>
                <h3 className="text-sm font-medium">{w.title}</h3>
              </div>
              <ArrowRight size={18} />
            </div>
          </a>
        ))}
      </div>
      <div className="mx-auto mt-8 max-w-7xl px-4 text-right">
        <a href="https://instagram.com/snapsync.studio" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-neutral-800 hover:text-black">
          <Instagram size={16} /> Follow @snapsync.studio
        </a>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-neutral-50 py-16 md:py-24">
      <SectionTitle eyebrow="Services" title="Simple, modular packages" desc="Transparent pricing and add‑ons for whatever you need." />
      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-3">
        {SERVICES.map((s) => (
          <div key={s.name} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-black p-2 text-white"><Camera size={16} /></div>
              <h3 className="text-lg font-semibold">{s.name}</h3>
            </div>
            <p className="mt-2 text-sm text-neutral-600">{s.blurb}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {s.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-neutral-700">
                  <Star size={14} /> {f}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-900">{s.price}</span>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-black px-3 py-2 text-xs font-medium text-white">Inquire <ArrowRight size={14} /></a>
            </div>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-7xl px-4 text-sm text-neutral-500">*Full wedding price guide available on request. Flexible payment plans.</p>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <SectionTitle eyebrow="About" title="Hi, I'm Ishan—your photo & film guy" desc="Photographer, cinematographer, and founder of Snap Sync Studio." />
      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 items-start gap-10 px-4 md:grid-cols-2">
        <div className="prose prose-neutral max-w-none">
          <p>
            Since 2015, I've helped couples and brands tell honest stories. My style is clean and modern with true‑to‑life color. I plan like a developer, shoot like a creative, and deliver like a pro.
          </p>
          <ul>
            <li>Based in <strong>Kansas City</strong> and <strong>Chicago</strong></li>
            <li>Photo • Video • Drone (licensed where applicable)</li>
            <li>Fast turnarounds and clear communication</li>
          </ul>
          <p>
            When I'm not shooting, I'm building tools and workflows that keep your experience effortless—from timeline templates to share‑ready galleries.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img className="h-60 w-full rounded-2xl object-cover" src="/images/about/ishan-1.jpg" alt="Ishan at work" />
          <img className="h-60 w-full rounded-2xl object-cover" src="/images/about/ishan-2.jpg" alt="BTS camera setup" />
          <img className="h-60 w-full rounded-2xl object-cover" src="/images/about/ishan-3.jpg" alt="City shoot" />
          <div className="flex h-60 w-full items-center justify-center rounded-2xl bg-neutral-100 text-center text-sm text-neutral-600">
            Add your logo/press mentions here
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { title: "Connect", desc: "Share your date, vibe, and must‑haves. We'll hop on a quick call.", icon: <Mail size={16} /> },
    { title: "Plan", desc: "We map shot lists, locations, and timelines to keep things smooth.", icon: <Calendar size={16} /> },
    { title: "Create", desc: "Shoot day! We direct when needed and document the in‑between moments.", icon: <Camera size={16} /> },
    { title: "Deliver", desc: "Polished edits in a beautiful gallery—ready to share, print, or post.", icon: <Sparkles size={16} /> },
  ];
  return (
    <section id="process" className="bg-neutral-50 py-16 md:py-24">
      <SectionTitle eyebrow="Process" title="A simple, guided experience" />
      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-4 px-4 md:grid-cols-4">
        {steps.map((s) => (
          <div key={s.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-xl bg-black px-3 py-1 text-xs font-medium text-white">
              {s.icon}
              {s.title}
            </div>
            <p className="text-sm text-neutral-700">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    {
      name: "A & R",
      quote: "Our gallery is stunning. We cried all over again.",
    },
    {
      name: "S & T",
      quote: "Professional, fast, and so easy to work with—book him!",
    },
    {
      name: "Kara (brand mgr)",
      quote: "Clean visuals that actually convert on socials."
    }
  ];
  return (
    <section className="bg-white py-16 md:py-24">
      <SectionTitle eyebrow="Kind words" title="What clients say" />
      <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 px-4 md:grid-cols-3">
        {quotes.map((q) => (
          <figure key={q.name} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <div className="flex items-center gap-1 text-black">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <blockquote className="mt-3 text-sm text-neutral-800">“{q.quote}”</blockquote>
            <figcaption className="mt-3 text-xs text-neutral-600">— {q.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function FAQs() {
  return (
    <section id="faqs" className="bg-neutral-50 py-16 md:py-24">
      <SectionTitle eyebrow="FAQs" title="You might be wondering…" />
      <div className="mx-auto mt-10 max-w-3xl space-y-4 px-4">
        {FAQS.map((f) => (
          <details key={f.q} className="group rounded-2xl border border-neutral-200 bg-white p-5 open:shadow-sm">
            <summary className="cursor-pointer list-none text-sm font-medium text-neutral-900">
              {f.q}
            </summary>
            <p className="mt-2 text-sm text-neutral-700">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative bg-white py-16 md:py-24">
      <SectionTitle eyebrow="Contact" title="Tell me about your shoot" desc="Share a few details and I'll reply quickly with availability & next steps." />
      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-8 px-4 md:grid-cols-2">
        <form className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm" action="https://formspree.io/f/your-id" method="POST">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs text-neutral-600">Name</label>
              <input name="name" required className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900" />
            </div>
            <div>
              <label className="text-xs text-neutral-600">Email</label>
              <input name="email" type="email" required className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900" />
            </div>
            <div>
              <label className="text-xs text-neutral-600">Phone</label>
              <input name="phone" className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900" />
            </div>
            <div>
              <label className="text-xs text-neutral-600">Event date</label>
              <input name="date" type="date" className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900" />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs text-neutral-600">What are you looking for?</label>
              <select name="service" className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900">
                <option>Weddings & Elopements</option>
                <option>Couples & Portraits</option>
                <option>Brand & Product</option>
                <option>Other</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="text-xs text-neutral-600">Message</label>
              <textarea name="message" rows={4} className="mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900" placeholder="Tell me about your vision, location, and budget range…" />
            </div>
          </div>
          <button type="submit" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white">
            <Mail size={16} /> Send inquiry
          </button>
          <p className="mt-3 text-xs text-neutral-500">Prefer email? <a href="mailto:ishanp032@gmail.com" className="underline">ishanp032@gmail.com</a></p>
        </form>
        <div className="rounded-2xl border border-neutral-200 p-6">
          <h3 className="text-lg font-semibold">Direct contact</h3>
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            <li className="flex items-center gap-2"><Phone size={16} /> <a href="tel:+16185315359">(618) 531‑5359</a></li>
            <li className="flex items-center gap-2"><Mail size={16} /> <a href="mailto:ishanp032@gmail.com">ishanp032@gmail.com</a></li>
            <li className="flex items-center gap-2"><Instagram size={16} /> <a href="https://instagram.com/snapsync.studio" target="_blank" rel="noreferrer">@snapsync.studio</a></li>
            <li className="flex items-center gap-2"><MapPin size={16} /> Kansas City • Chicago</li>
          </ul>
          <div className="mt-6 rounded-xl bg-neutral-50 p-4 text-sm text-neutral-700">
            <p className="font-medium">Booking tip:</p>
            <p>Spring and fall weekends book fast. Reach out early for best availability.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white py-10 text-sm">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white"><Camera size={16} /></div>
            <span className="font-semibold">Snap Sync Studio</span>
          </div>
          <p className="mt-3 text-neutral-600">Clean, timeless photo & film. Kansas City • Chicago • Anywhere your story takes us.</p>
        </div>
        <div className="flex gap-8">
          <div>
            <p className="font-medium">Explore</p>
            <ul className="mt-2 space-y-2 text-neutral-700">
              <li><a href="#portfolio" className="hover:underline">Portfolio</a></li>
              <li><a href="#services" className="hover:underline">Services</a></li>
              <li><a href="#about" className="hover:underline">About</a></li>
              <li><a href="#contact" className="hover:underline">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="font-medium">Legal</p>
            <ul className="mt-2 space-y-2 text-neutral-700">
              <li><a href="#" className="hover:underline">Terms</a></li>
              <li><a href="#" className="hover:underline">Privacy</a></li>
              <li><a href="#" className="hover:underline">Licensing</a></li>
            </ul>
          </div>
        </div>
        <div>
          <p className="font-medium">Get on the list</p>
          <p className="mt-2 text-neutral-600">Occasional updates, model calls, and mini sessions.</p>
          <form className="mt-3 flex max-w-md gap-2">
            <input type="email" placeholder="email@example.com" className="w-full rounded-xl border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900" />
            <button className="rounded-xl bg-black px-3 py-2 text-sm font-medium text-white">Join</button>
          </form>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl px-4 text-neutral-500">© {new Date().getFullYear()} Snap Sync Studio. All rights reserved.</div>
    </footer>
  );
}

export default function SnapSyncStudioSite() {
  return (
    <main className="scroll-smooth">
      <NavBar />
      <Hero />
      <Portfolio />
      <Services />
      <About />
      <Process />
      <Testimonials />
      <FAQs />
      <Contact />
      <Footer />

      {/* Floating CTA */}
      <a href="#contact" className="fixed bottom-6 right-6 inline-flex items-center gap-2 rounded-2xl bg-black px-4 py-3 text-sm font-medium text-white shadow-lg transition hover:shadow-xl">
        <Calendar size={16} /> Check availability
      </a>
    </main>
  );
}
