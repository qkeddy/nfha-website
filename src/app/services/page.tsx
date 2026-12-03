import type { Metadata } from "next";
import Image from "next/image";
import { Network, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { PageHeader } from "@/components/page-header";
import { SectionHeading } from "@/components/sections";
import { Snapshots } from "@/components/snapshots";

export const metadata: Metadata = {
  title: "Services, Programs & Initiatives",
  description:
    "Rental housing and assistance, housing counseling, Section 8 vouchers, Family Self-Sufficiency, first-time homebuyer education, home rehabilitation, foreclosure prevention and the Workforce Housing Fund from the North Fork Housing Alliance.",
};

type Card = { title: string; body: React.ReactNode };

function CardPair({ cards, tone }: { cards: Card[]; tone: string }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {cards.map((c) => (
        <article key={c.title} className={`rounded-3xl p-8 sm:p-10 ${tone}`}>
          <h3 className="text-2xl leading-tight font-bold text-brand-night">{c.title}</h3>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-ink-soft">{c.body}</div>
        </article>
      ))}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-brand">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

function PhotoPair({ photos }: { photos: { src: string; alt: string }[] }) {
  return (
    <div className="my-14 grid grid-cols-2 gap-1.5">
      {photos.map((p) => (
        <div key={p.src} className="relative aspect-[3/2]">
          <Image src={p.src} alt={p.alt} fill sizes="50vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

const counseling: Card[] = [
  {
    title: "Counseling Activities",
    body: (
      <>
        <p>
          NFHA has developed a variety of housing counseling services to assist
          more than 1,000 families a year in helping them to obtain, improve and
          retain adequate affordable housing. Services include information,
          technical assistance in preparing government and conventional loan
          packaging, mediation and advocacy for affordable housing and
          budgeting.
        </p>
        <p>
          Our counseling program for first time homebuyers has resulted in
          technical assistance to 700 households since 1989. Counseling has
          prevented homelessness and eviction by offering relocation,
          placement, mediation, subsidy assistance to low-income tenants and
          comprehensive assistance including rehabilitation for low-income
          homeowners. The counseling generates an average of $500,000 in
          loan/grant assistance annually.
        </p>
      </>
    ),
  },
  {
    title: "Counseling Services:",
    body: (
      <Bullets
        items={[
          "Assist with financial management and budgeting counseling to help families make informed financial decisions.",
          "Counseling and assistance for tenants seeking stable housing.",
          "Fair housing education to promote equal housing opportunities.",
          "Predatory lending education to help protect consumers from unfair lending practices.",
          "Counseling and referrals for individuals and families experiencing homelessness.",
        ]}
      />
    ),
  },
];

const programs: Card[] = [
  {
    title: "Section 8 Housing Choice Voucher Program",
    body: (
      <Bullets
        items={[
          "Provides a safety net for participants – example: loss of a job.",
          "Participant’s share of the rent decreases when the income decreases and vice versa.",
          "Designed for participants to contribute 30% of their gross income towards the rent.",
          "We administer HUD-funded rental vouchers that pay a part of eligible tenants’ monthly rent directly to landlords.",
          "Provide eligible applicants with rental housing in decent, safe and sanitary conditions.",
          "Participant required to live in service area for one year and then may port their voucher to anywhere in the U.S.",
        ]}
      />
    ),
  },
  {
    title: "Family Self-Sufficiency (FSS) Program",
    body: (
      <>
        <p>
          The FSS Program pairs tenants with case managers to set multi-year
          education, job training, and career goals.
        </p>
        <Bullets
          items={[
            "Supports participating households as they work towards long-term economic independence.",
            "Participants receive housing assistance and are connected with appropriate, necessary support services and resources in their communities to move the family toward economic self-sufficiency.",
            "Goal-oriented case management available to participating Section 8 Voucher holders.",
          ]}
        />
      </>
    ),
  },
];

const homebuyers: Card[] = [
  {
    title: "First-Time Homebuyer’s Assistance & Education Program",
    body: (
      <p>
        Offers first-time homebuyer counseling, pre-purchase education
        workshops, financial/budget management guidance and predatory lending
        education.
      </p>
    ),
  },
  {
    title: "First Time Homebuyer’s Workshops",
    body: (
      <>
        <p>
          Workshops provide consumer education; helps potential homebuyers
          understand the responsibilities and challenges in buying a home and
          maintaining it.
        </p>
        <Bullets
          items={[
            "One-on-One pre-purchase counseling covering credit repair, budgeting, mortgage readiness, down-payment assistance options, and avoiding predatory lending.",
          ]}
        />
        <p>
          Mortgage companies and grant programs are requiring individuals to
          provide a certificate of proof of their counseling under this
          program.
        </p>
      </>
    ),
  },
];

const rehab: Card[] = [
  {
    title: "Homeowners’ Housing Rehabilitation Program",
    body: (
      <p>
        We administer the Town of Southold Rehabilitation Program, which helps
        eligible low-income homeowners to fund essential health, safety and
        structural repairs (roof, heating system, accessibility upgrades) so
        they can remain safely in their homes.
      </p>
    ),
  },
  {
    title: "Foreclosure & Homelessness Prevention",
    body: (
      <p>
        Counselors assist homeowners facing mortgage delinquency or default
        with lender negotiations and loss-mitigation plans and offer housing
        search and stabilization guidance for residents at risk of
        displacement; provide mortgage delinquency and foreclosure prevention
        counseling to help homeowners facing financial hardship.
      </p>
    ),
  },
];

const initiatives = [
  {
    title: "Workforce Housing Fund",
    body: "Dedicated to acquiring properties, renovating / rehabilitating existing homes and buildings and developing new homes for households earning 80-120% of AMI.",
    href: "/the-fund",
  },
  {
    title: "Community Partnerships",
    body: "We work with Federal, State, local agencies, nonprofit organizations and for-profit businesses to make an impact that will benefit all stakeholders.",
    href: "/work-with-us",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader icon={Network} title={<>Services, Programs &amp; Initiatives</>} accent="teal">
        <div className="space-y-5">
          <p>
            The <strong>North Fork Housing Alliance</strong> provides
            comprehensive housing and community services, programs, information
            and resources for all low, moderate and middle income residents who
            wish to acquire affordable housing – currently serving Orient Point
            to Laurel.
          </p>
          <p>
            We work with Federal, State, local agencies, nonprofit
            organizations, property owners, landlords, builders and developers
            to build a stronger North Fork community.
          </p>
          <div>
            <h2 className="font-bold text-ink">Rental Housing &amp; Assistance</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-6 marker:text-brand">
              <li>
                <strong>Affordable Rental Units</strong>: We operate 50 units
                including multi-family homes for low-income individuals and
                families.
              </li>
              <li>
                <strong>Affordable Housing Development</strong>: We utilize
                grants and program funds to acquire, construct and improve
                residential units for low-income buyers and renters.
              </li>
              <li>
                <strong>Match Renters &amp; Landlords</strong>
                <br />
                We match local homeowners / landlords with trusted and vetted
                local workers seeking housing.
              </li>
              <li>
                <strong>Maintain current database of qualified workforce renters</strong>
              </li>
            </ul>
          </div>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Services" title="Help for every step of the housing journey" />
        <Snapshots className="mt-10 max-w-3xl" />
        <div className="mt-10">
          <CardPair cards={counseling} tone="bg-mist" />
        </div>
      </div>

      <PhotoPair
        photos={[
          { src: "/images/services/1-handshake.jpg", alt: "A counselor shaking hands with a client across a desk" },
          { src: "/images/services/2-couple-hug.jpg", alt: "A couple hugging, one holding a set of house keys" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Programs" title="Designed for self-sufficiency & resilience" />
        <div className="mt-10">
          <CardPair cards={programs} tone="bg-sand" />
        </div>
      </div>

      <PhotoPair
        photos={[
          { src: "/images/services/3-family-moving-box.jpg", alt: "A father carrying a moving box beside his smiling daughter" },
          { src: "/images/services/4-family-moving-in.jpg", alt: "A family carrying boxes into a bright new home" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={<span className="text-brand">Homeownership, Counseling &amp; Rehabilitation</span>}>
          Providing the knowledge and tools that give peace of mind and security.
        </SectionHeading>
        <div className="mt-10">
          <CardPair cards={homebuyers} tone="bg-mint" />
        </div>
      </div>

      <PhotoPair
        photos={[
          { src: "/images/services/5-couple-yellow-door.jpg", alt: "A smiling couple in front of their yellow front door" },
          { src: "/images/services/6-seniors-garden.jpg", alt: "An older couple embracing outside their home" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CardPair cards={rehab} tone="bg-sand" />
      </div>

      <PhotoPair
        photos={[
          { src: "/images/services/7-ac-installation.jpg", alt: "A technician installing a wall-mounted heating and cooling unit" },
          { src: "/images/services/8-roof-repair.jpg", alt: "A roofer in work gloves laying asphalt shingles" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Initiatives" title="Building what comes next" />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {initiatives.map((p) => (
            <a
              key={p.title}
              href={p.href}
              className="group rounded-3xl p-8 ring-1 ring-sand-deep transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-night/10 sm:p-10"
            >
              <h3 className="text-2xl font-bold text-brand-night group-hover:text-brand">{p.title}</h3>
              <p className="mt-3 text-lg text-ink-soft">{p.body}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-3">
        <div className="relative aspect-[4/3]">
          <Image src="/images/places/renovation.jpg" alt="A home under renovation" fill sizes="33vw" className="object-cover" />
        </div>
        <div className="flex items-center bg-marigold p-10">
          <p className="font-display text-3xl leading-tight font-bold text-ink">
            Helping local residents remain in the community they love.
          </p>
        </div>
        <div className="relative aspect-[4/3]">
          <Image src="/images/places/neighborhood.jpg" alt="A family walking to their home" fill sizes="33vw" className="object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-5 rounded-3xl bg-brand p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div>
            <Sparkles className="h-8 w-8 text-sun" aria-hidden="true" />
            <h2 className="mt-3 text-3xl font-bold">Not sure where to start?</h2>
            <p className="mt-2 text-white/80">Call or email our Greenport office and we&apos;ll point you in the right direction.</p>
          </div>
          <ButtonLink href="/contact" variant="sun">Contact us</ButtonLink>
        </div>
      </section>
    </>
  );
}
