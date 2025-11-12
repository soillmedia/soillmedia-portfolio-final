import React, { useMemo, useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";

const SITE = {
  name: "So iLL Media",
  tagline: "Videography & Photography",
  email: "so.ill.medias@gmail.com",
  location: "Based in West Palm Beach, FL",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/so.ill.media/?igsh=MTJyM2hkZDl5eWNlag%3D%3D&utm_source=qr" },
    { label: "YouTube", href: "https://www.youtube.com/@soillmedia" },
  ],
  formspreeEndpoint: "https://formspree.io/f/mdkyobkv",
  calendlyUrl: "https://calendly.com/so-ill-medias/30min",
  logoPath: "/logo.png",
};

// Demo content — replace with your real work
const ITEMS = [
  {
    id: "p1",
    type: "photo",
    title: "Golden Hour Portraits",
    cover:
      "https://images.unsplash.com/photo-1517467139951-f5a925c9f9de?q=80&w=1400&auto=format&fit=crop",
    description: "Natural light portraits at sunset.",
  },
  {
    id: "v1",
    type: "video",
    title: "Brand Short: Kinetic Coffee",
    cover:
      "https://images.unsplash.com/photo-1507138451611-3001135909a6?q=80&w=1400&auto=format&fit=crop",
    videoEmbed:
      "https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1",
    description: "30s social cut highlighting craft and motion.",
  },
  {
    id: "proj1",
    type: "project",
    title: "Client Case Study – Northline",
    cover:
      "https://images.unsplash.com/photo-1536305030431-876eedc4a37a?q=80&w=1400&auto=format&fit=crop",
    description: "Launch visuals across web + socials: direction, shoot, edit.",
  },
  {
    id: "p2",
    type: "photo",
    title: "Editorial – Neon Nights",
    cover:
      "https://images.unsplash.com/photo-1507908708918-778587c8d5bd?q=80&w=1400&auto=format&fit=crop",
    description: "Moody city editorial with mixed light.",
  },
  {
    id: "v2",
    type: "video",
    title: "Music Video: Midnight Drive",
    cover:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=1400&auto=format&fit=crop",
    videoEmbed:
      "https://player.vimeo.com/video/76979871?h=8272103f6e&title=0&byline=0&portrait=0",
    description: "Narrative performance with stylized lighting.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Professional, creative, and fast — So iLL Media elevated our brand visuals beyond expectations.",
    author: "Maya R.",
    role: "Brand Manager, Kinetic Coffee",
  },
  {
    quote:
      "They captured our day perfectly. The film still makes us tear up!",
    author: "Jess & Aaron",
    role: "Wedding Clients",
  },
];

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-neutral-950 text-neutral-100">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

function Header() {
  const links = [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <header className="sticky top-0 z-40 backdrop-blur border-b border-white/10 bg-neutral-950/70">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={SITE.logoPath}
            alt={`${SITE.name} logo`}
            className="h-6 w-auto object-contain hidden sm:block"
          />
          <span className="font-semibold tracking-tight text-lg">{SITE.name}</span>
          <span className="ml-2 text-neutral-400 text-sm hidden sm:inline">/ {SITE.tagline}</span>
        </Link>
        <nav className="hidden sm:flex gap-6 text-sm">
          {links.map((l) => (
            <NavLink
              key={l.href}
              to={l.href}
              className={({ isActive }) =>
                `hover:text-white text-neutral-300 ${isActive ? "text-white" : ""}`
              }
              end
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="sm:hidden">
          <Link
            to="/contact"
            className="px-3 py-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-sm"
          >
            Book Now
          </Link>
        </div>
      </div>
    </header>
  );
}

// ====== Pages ======
function Home() {
  return (
    <main>
      <Hero />
      <HomeHighlights />
      <HomeTestimonials />
      <CTA />
    </main>
  );
}

function PortfolioPage() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const filtered = useMemo(() => {
    if (filter === "All") return ITEMS;
    return ITEMS.filter((i) => i.type === filter.toLowerCase());
  }, [filter]);

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-semibold">Portfolio</h1>
          <p className="text-neutral-400 mt-1">Photos, videos, and client projects.</p>
        </div>
        <div className="flex gap-2">
          {["All", "Photo", "Video", "Project"].map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-3 py-1.5 rounded-xl text-sm border ${
                filter === t
                  ? "bg-white text-neutral-900 border-white"
                  : "border-white/15 text-neutral-300 hover:bg-white/10"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((it) => (
          <Card key={it.id} item={it} onOpen={setLightbox} />
        ))}
      </div>

      {lightbox && (
        <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
      )}
    </main>
  );
}

function AboutPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-1">
          <h1 className="text-3xl sm:text-4xl font-semibold">About</h1>
          <p className="text-neutral-400 mt-2">{SITE.location}</p>
        </div>
        <div className="md:col-span-2 space-y-6">
          <p className="text-neutral-300 leading-relaxed">
            We’re {SITE.name}, a {SITE.tagline.toLowerCase()} studio focused on story-first visuals and natural, emotive moments. We collaborate with brands, artists, and couples to craft work that feels alive.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 text-neutral-300">
            <li className="flex items-center gap-2"><span className="opacity-60">•</span> Commercial & brand films</li>
            <li className="flex items-center gap-2"><span className="opacity-60">•</span> Editorial & portraits</li>
            <li className="flex items-center gap-2"><span className="opacity-60">•</span> Weddings & events</li>
            <li className="flex items-center gap-2"><span className="opacity-60">•</span> Social-first content</li>
          </ul>
          <section>
            <h2 className="text-xl font-medium">Selected Clients</h2>
            <p className="text-neutral-400 mt-1">Add your logos or names here.</p>
          </section>
        </div>
      </div>
    </main>
  );
}

function ContactPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h1 className="text-3xl sm:text-4xl font-semibold">Contact & Booking</h1>
          <p className="text-neutral-300 mt-2">
            Tell us about your project, timelines, and budget. We typically reply within 24 hours.
          </p>
          <div className="mt-4 flex gap-3 flex-wrap">
            <a
              href={`mailto:${SITE.email}`}
              className="px-4 py-2 rounded-xl bg-white text-neutral-900"
            >
              Email Us
            </a>
            {SITE.socials.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl border border-white/20 hover:bg-white/10"
              >
                {s.label}
              </a>
            ))}
          </div>

          {SITE.calendlyUrl && (
            <div className="mt-8">
              <h2 className="text-xl font-medium">Book a call</h2>
              <p className="text-neutral-400 text-sm">Pick a time that works for you.</p>
              <div className="mt-3 aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10">
                <iframe
                  title="Calendly Scheduling"
                  src={`${SITE.calendlyUrl}?hide_event_type_details=1&hide_gdpr_banner=1`}
                  className="w-full h-full"
                  frameBorder="0"
                />
              </div>
            </div>
          )}
        </div>

        <div>
          <Form />
        </div>
      </div>
    </main>
  );
}

// ====== Shared Sections ======
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(120,119,198,0.35)_0%,rgba(0,0,0,0)_70%)]" />
      <div className="max-w-6xl mx-auto px-4 py-20 sm:py-28">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-6xl font-bold leading-tight">
            Cinematic stories. Striking stills.
          </h1>
          <p className="mt-4 text-neutral-300 text-lg">
            {SITE.name} crafts visuals for brands, artists, and couples.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/portfolio"
              className="px-5 py-2.5 rounded-2xl bg-white text-neutral-900 font-medium"
            >
              View Portfolio
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-2xl border border-white/20 bg-white/0 hover:bg-white/10"
            >
              Book a Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeHighlights() {
  const preview = ITEMS.slice(0, 6);
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold">Selected Work</h2>
          <p className="text-neutral-400 mt-1">A quick taste — see more in Portfolio.</p>
        </div>
        <Link to="/portfolio" className="text-sm text-neutral-300 hover:text-white">View all →</Link>
      </div>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {preview.map((it) => (
          <article key={it.id} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <Link to="/portfolio">
              <div className="aspect-video overflow-hidden">
                <img
                  src={it.cover}
                  alt={it.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <div className="text-sm uppercase tracking-wide text-neutral-400">{it.type}</div>
                <h3 className="mt-1 text-lg font-medium">{it.title}</h3>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function HomeTestimonials() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl sm:text-3xl font-semibold">Kind Words</h2>
      <div className="mt-6 grid md:grid-cols-2 gap-5">
        {TESTIMONIALS.map((t, i) => (
          <blockquote key={i} className="p-6 rounded-2xl border border-white/10 bg-white/5">
            <p className="text-lg">“{t.quote}”</p>
            <footer className="mt-3 text-sm text-neutral-400">— {t.author}{t.role ? `, ${t.role}` : ""}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="max-w-6xl mx_auto px-4 py-16">
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold">Ready to create something together?</h2>
        <p className="text-neutral-300 mt-2">Tell us your vision — we’ll handle the light.</p>
        <Link
          to="/contact"
          className="inline-block mt-6 px-5 py-2.5 rounded-2xl bg-white text-neutral-900 font-medium"
        >
          Get a Quote
        </Link>
      </div>
    </section>
  );
}

// ====== Reusable Components ======
function Card({ item, onOpen }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <button
        onClick={() =>
          onOpen({
            type: item.type,
            src: item.type === "video" ? item.videoEmbed : item.cover,
            title: item.title,
          })
        }
        className="block w-full text-left"
      >
        <div className="aspect-video overflow-hidden">
          <img
            src={item.cover}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="p-4">
          <div className="text-sm uppercase tracking-wide text-neutral-400">{item.type}</div>
          <h3 className="mt-1 text-lg font-medium">{item.title}</h3>
          {item.description && (
            <p className="mt-1 text-neutral-400 text-sm line-clamp-2">{item.description}</p>
          )}
        </div>
      </button>
    </article>
  );
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 px-3 py-1.5 rounded-xl bg-white text-neutral-900"
      >
        Close
      </button>
      <div className="w-full max-w-4xl">
        {item.type === "video" ? (
          <div className="aspect-video">
            <iframe
              src={item.src}
              title={item.title}
              className="w-full h-full rounded-xl"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <img src={item.src} alt={item.title} className="w-full rounded-xl" />
        )}
        <div className="mt-3 text-center text-neutral-300">{item.title}</div>
      </div>
    </div>
  );
}

function Form() {
  const [state, setState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!SITE.formspreeEndpoint) {
      alert("Add a Formspree endpoint in SITE.formspreeEndpoint or use the Email button.");
      return;
    }
    try {
      const res = await fetch(SITE.formspreeEndpoint, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(e.currentTarget),
      });
      if (res.ok) setSent(true);
      else alert("There was a problem sending your message.");
    } catch (err) {
      alert("Network error – try again later.");
    }
  };

  if (sent) {
    return (
      <div className="p-6 rounded-2xl border border-green-400/30 bg-green-500/10">
        <div className="font-medium">Thanks! Your message is on its way.</div>
        <div className="text-neutral-300 text-sm mt-1">We’ll get back to you soon.</div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input type="hidden" name="_subject" value="New inquiry from So iLL Media" />
      <div className="grid sm:grid-cols-2 gap-3">
        <Input label="Name" name="name" value={state.name} onChange={(e) => setState({ ...state, name: e.target.value })} />
        <Input label="Email" type="email" name="email" value={state.email} onChange={(e) => setState({ ...state, email: e.target.value })} />
      </div>
      <Input label="Message" name="message" textarea value={state.message} onChange={(e) => setState({ ...state, message: e.target.value })} />
      <button type="submit" className="w-full px-4 py-2 rounded-xl bg-white text-neutral-900">Send</button>
      <p className="text-xs text-neutral-400">This form uses Formspree (free). Add your domain in Formspree settings after deploy.</p>
    </form>
  );
}

function Input({ label, textarea, ...props }) {
  return (
    <label className="block">
      <div className="mb-1 text-sm text-neutral-300">{label}</div>
      {textarea ? (
        <textarea
          className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30 min-h-[140px]"
          {...props}
        />
      ) : (
        <input
          className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30"
          {...props}
        />
      )}
    </label>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-neutral-400 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
        <div>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
        <div className="flex gap-4">
          {SITE.socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">{s.label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
