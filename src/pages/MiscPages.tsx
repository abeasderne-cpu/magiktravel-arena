import { useState, type FormEvent } from "react";
import { Link } from "../router";
import { Container, Logo, Button } from "../ui";
import { IconArrowLeft, IconBadge, IconCheck, IconCircleCheck, IconHeadphones, IconMail, IconSparkles } from "../icons";

export function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-serif text-7xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold">This page took a wrong turn</h1>
      <p className="mt-2 max-w-md text-muted">The link may be outdated, or the page has moved. Let's get you back on route.</p>
      <Link to="/" className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-dark">
        <IconArrowLeft size={16} /> Back to home
      </Link>
    </Container>
  );
}

const pillars = [
  { icon: IconSparkles, title: "Handpicked, not harvested", text: "Every tour, hotel and route is chosen by a small editorial team and re-checked each season. We list fewer things so that everything we list is good." },
  { icon: IconBadge, title: "Transparent pricing", text: "You pay the partner's price. We earn a commission from the booking platform — never from you — and we tell you so on every page." },
  { icon: IconHeadphones, title: "Humans on call", text: "Plans change. Our support team answers within the hour, in English, French, Hindi and Arabic, seven days a week." },
];

export function AboutPage({ contact = false }: { contact?: boolean }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email) || form.message.trim().length < 10) {
      setError("Please fill in your name, a valid email and a short message.");
      return;
    }
    setError("");
    setSent(true);
  };

  return (
    <>
      <section className="bg-surface py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{contact ? "Contact" : "About Magik Travel"}</p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">{contact ? "We'd love to hear from you." : "Three countries, one honest travel guide."}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Magik Travel started as a newsletter comparing flights to Rome, Delhi and Marrakech. Today it's a curated booking site for Italy, India and Morocco — built on the belief that fewer, better options beat an endless list.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-card">
            <Logo height={104} />
            <p className="mt-4 text-sm text-muted">Founded 2022 · 14 editorial contributors across 3 countries</p>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-xl border border-line p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <p.icon size={20} />
                </span>
                <h2 className="mt-4 text-lg font-bold">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-surface py-12">
        <Container className="grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
          {[
            ["3", "destinations"],
            ["25+", "partner operators"],
            ["48", "curated experiences"],
            ["12k+", "travellers guided"],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="text-4xl font-bold tabular-nums text-brand">{n}</p>
              <p className="mt-1 text-sm text-muted">{l}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div id="contact" className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Talk to us</h2>
            <p className="mt-3 text-muted">Questions about a tour, a booking or a partnership? We reply within one business day.</p>
            <p className="mt-6 flex items-center gap-2 text-sm">
              <IconMail size={16} className="text-brand" /> hello@magiktravel.example
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm">
              <IconCircleCheck size={16} className="text-success" /> Partnering with Travelpayouts, Viator and GetYourGuide
            </p>
          </div>
          <div className="rounded-2xl border border-line p-6">
            {sent ? (
              <div className="py-6 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-soft text-success">
                  <IconCheck size={26} />
                </span>
                <p className="mt-4 text-lg font-semibold">Message sent</p>
                <p className="mt-1 text-sm text-muted">Thanks {form.name.split(" ")[0]} — we'll be in touch shortly.</p>
                <Button variant="outline" className="mt-5" onClick={() => setSent(false)}>
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="h-11 rounded-lg border border-line px-3 text-sm outline-none focus:border-brand" />
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email address" className="h-11 rounded-lg border border-line px-3 text-sm outline-none focus:border-brand" />
                </div>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" rows={5} className="w-full rounded-lg border border-line px-3 py-2.5 text-sm outline-none focus:border-brand" />
                {error && <p className="text-sm text-danger">{error}</p>}
                <Button type="submit" className="w-full sm:w-auto">
                  Send message
                </Button>
              </form>
            )}
          </div>
          </div>
        </Container>
      </section>
    </>
  );
}

const legal = {
  privacy: {
    title: "Privacy Policy",
    intro: "This is a demonstration website. The policy below explains, in plain language, how a site like this would handle your information.",
    sections: [
      ["What we collect", "We store your bookings in your browser's local storage so you can review them later. We do not send your name, email or travel dates to any server."],
      ["Cookies & analytics", "Anonymous, aggregate analytics may be used to understand which destinations are popular. No advertising profiles are built."],
      ["Partner links", "When you follow a link to a partner such as Viator or GetYourGuide, their own privacy policies apply to the booking process."],
      ["Your choices", "You can clear stored bookings at any time from the 'My bookings' panel, or by clearing your browser's site data."],
    ],
  },
  disclosure: {
    title: "Affiliate Disclosure",
    intro: "Magik Travel is reader-supported. Some links on this site are affiliate links, which means we may earn a commission if you book through them.",
    sections: [
      ["How it works", "When you click through to a partner and complete a booking, the partner pays us a small commission. The price you pay is exactly the same as booking directly."],
      ["Who our partners are", "Tours and activities are fulfilled by Viator and GetYourGuide. Flight and hotel results are provided through the Travelpayouts network."],
      ["What it means for our recommendations", "Commissions do not influence which experiences we feature. Our editors select tours and stays first; affiliate availability is checked afterwards."],
      ["Questions", "If you'd like to know more, reach out through the contact form on the About page."],
    ],
  },
};

export function LegalPage({ section }: { section: "privacy" | "disclosure" }) {
  const doc = legal[section];
  return (
    <Container className="max-w-3xl py-14">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Company</p>
      <h1 className="mt-3 font-serif text-4xl font-bold">{doc.title}</h1>
      <p className="mt-4 text-lg text-muted">{doc.intro}</p>
      <div className="mt-8 space-y-8">
        {doc.sections.map(([h, p]) => (
          <section key={h}>
            <h2 className="text-xl font-bold">{h}</h2>
            <p className="mt-2 leading-relaxed text-ink/85">{p}</p>
          </section>
        ))}
      </div>
      <p className="mt-10 text-sm text-muted">Last updated 1 January 2026.</p>
    </Container>
  );
}
