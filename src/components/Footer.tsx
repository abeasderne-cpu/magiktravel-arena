import { Link } from "../router";
import { Container, Logo, PartnerNote } from "../ui";
import { IconGlobe } from "../icons";

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="text-base font-semibold">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map(([label, to]) => (
          <li key={to}>
            <Link to={to} className="text-sm text-white/70 transition-colors hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo height={76} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Handpicked journeys, boutique stays and honest guides across Italy, India and Morocco — all in one place.
          </p>
          <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-white/90">
            <IconGlobe size={16} className="text-sea" /> travelpayouts
          </p>
          <PartnerNote light className="mt-1" />
        </div>
        <FooterCol
          title="Destinations"
          links={[
            ["Italy", "/destinations/Italy"],
            ["India", "/destinations/India"],
            ["Morocco", "/destinations/Morocco"],
            ["Trip Planner Quiz", "/quiz"],
          ]}
        />
        <FooterCol
          title="Travel Resources"
          links={[
            ["Flight Search", "/search?type=flights"],
            ["Popular Stays", "/search?type=hotels"],
            ["Tours & Activities", "/search?type=activities"],
            ["Travel Guides", "/blog"],
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            ["About", "/about"],
            ["Contact", "/contact"],
            ["Privacy", "/privacy"],
            ["Affiliate Disclosure", "/disclosure"],
            ["Admin", "/admin"],
          ]}
        />
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Magik Travel. All rights reserved.</p>
          <p>Prices and availability are confirmed on the provider site. Direct listing links are not currently affiliate-tracked.</p>
        </Container>
      </div>
    </footer>
  );
}
