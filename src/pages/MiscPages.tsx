import { Link } from "../router";
import { Container, Logo } from "../ui";
import { IconArrowLeft, IconBadge, IconHeadphones, IconSparkles } from "../icons";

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
  { icon: IconSparkles, title: "Three destinations", text: "Explore Italy, India and Morocco through practical itineraries, stays and experience ideas." },
  { icon: IconBadge, title: "Clear provider links", text: "Prices shown as examples are not live quotes. Check availability and terms on the provider's website." },
  { icon: IconHeadphones, title: "Support where you book", text: "The provider you choose handles confirmations, booking changes and customer service." },
];

export function AboutPage({ contact = false }: { contact?: boolean }) {
  return (
    <>
      <section className="bg-surface py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{contact ? "Contact" : "About Magik Travel"}</p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">{contact ? "Questions about your trip?" : "Three countries, one honest travel guide."}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Magik Travel brings together trip ideas for Italy, India and Morocco. Browse routes, stays and experiences here, then confirm the current options on the provider's site.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-card">
            <Logo height={104} />
            <p className="mt-4 text-sm text-muted">Italy · India · Morocco</p>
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

      <section className="py-14">
        <Container>
          <div id="contact" className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Booking assistance</h2>
              <p className="mt-3 text-muted">For a flight, stay or activity you purchased, use the contact details in your provider confirmation. Magik Travel does not access or change provider reservations.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold">About our links</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Our curated links currently open the provider's site directly. For details about external booking links and commissions, read the affiliate disclosure.</p>
              <Link to="/disclosure" className="mt-4 inline-flex text-sm font-semibold text-brand hover:underline">Read affiliate disclosure</Link>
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
    intro: "Magik Travel is a travel guide. Booking details and payments are entered directly on the provider's website, not here.",
    sections: [
      ["What we collect", "Magik Travel does not process payments or confirm travel reservations. Hotel, tour and flight bookings are completed on the provider's website."],
      ["Cookies & analytics", "Anonymous, aggregate analytics may be used to understand which destinations are popular. No advertising profiles are built."],
      ["Partner links", "When you follow a link to a provider such as Klook or Aviasales, their own privacy policies apply to the booking process."],
      ["Your choices", "You can browse Magik Travel without visiting a provider. The provider handles any booking details you choose to submit there."],
    ],
  },
  disclosure: {
    title: "Affiliate Disclosure",
    intro: "Magik Travel may use affiliate tools in the future. The current curated listing links open provider pages directly without affiliate tracking.",
    sections: [
      ["How it works", "Some tools on Magik Travel may be affiliate links. The curated Klook and Aviasales listing links currently open those providers directly without affiliate tracking. If tracked tools are added later, a commission may be earned at no extra cost to you."],
      ["Who our partners are", "Curated stays and experience examples link to Klook. Flight route ideas link to Aviasales. Those direct links are not affiliate-tracked until Magik Travel's own partner tools are configured."],
      ["What it means for our recommendations", "The listed stays and experiences are examples, not live inventory. Confirm all prices, terms and availability on the provider's page."],
      ["Questions", "Read the details on the provider's listing before paying or contact that provider about an existing booking."],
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
