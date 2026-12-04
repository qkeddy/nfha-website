import type { Metadata } from "next";
import Image from "next/image";
import { Building, Heart, Home, KeyRound, Landmark, Users } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { PeopleStrip, SectionHeading, fundStrip } from "@/components/sections";

export const metadata: Metadata = {
  title: "The Workforce Housing Fund",
  description:
    "A dedicated fund of the North Fork Housing Alliance for the preservation and development of housing for households earning 80% to 120% of Area Median Income.",
};

const heroPhotos = [
  { src: "/images/fund/server.jpg", alt: "A smiling restaurant server holding a tablet" },
  { src: "/images/fund/teacher.jpg", alt: "A teacher helping a student with schoolwork" },
  { src: "/images/fund/firefighter.jpg", alt: "A firefighter in a red helmet, seen from behind" },
  { src: "/images/fund/parent-child.jpg", alt: "A father lifting his toddler in a grocery aisle" },
];

const workPhotos = [
  { src: "/images/fund/work-truck.jpg", alt: "A contractor’s work truck with ladders parked outside a house" },
  { src: "/images/fund/renovation.jpg", alt: "A two-story house under renovation with work tables out front" },
  { src: "/images/fund/electrician.jpg", alt: "An electrician in a hard hat wiring a panel" },
];

/** Existing and in-progress examples (WHF photos in the 12-3-26 assets). */
const examples = [
  { src: "/images/fund/examples/1-white-cottage-picket.jpg", alt: "A white cottage behind a picket fence and hedge" },
  { src: "/images/fund/examples/2-barn-conversion.jpg", alt: "A weathered shingled barn at the end of a driveway beside a cedar-shingled house" },
  { src: "/images/fund/examples/3-shingled-cottage-patio.jpg", alt: "A gray shingled cottage with a brick chimney and a patio" },
  { src: "/images/fund/examples/4-cottage-skylight.jpg", alt: "A small cottage with a skylight behind a wooden fence" },
  { src: "/images/fund/examples/5-garage-conversion.jpg", alt: "A long, low outbuilding with a garage door converted for living space" },
  { src: "/images/fund/examples/6-adu-construction.jpg", alt: "A two-story accessory dwelling unit under construction behind a house" },
  { src: "/images/fund/examples/7-farmhouse-before.jpg", alt: "A small, worn farmhouse with a front porch awaiting rehabilitation" },
  { src: "/images/fund/examples/8-victorian-shingle.jpg", alt: "A shingled Victorian house behind a white picket fence" },
];

const mechanisms = [
  {
    icon: Home,
    title: "Purchase existing homes & add an ADU",
    body: "Purchase existing homes within Southold Town and, where zoning allows, add an accessory dwelling unit, creating two distinct rentals from a single parcel: the primary residence and the new ADU. This effectively doubles the households served per property while making efficient use of existing land and infrastructure.",
    color: "bg-sun",
  },
  {
    icon: Building,
    title: "Multifamily rentals on one parcel",
    body: "Pursue acquisitions and partnerships that allow for multiple rentals on one parcel of land.",
    color: "bg-sky",
  },
  {
    icon: KeyRound,
    title: "Permanently affordable home ownership",
    body: "Pursue acquisitions and partnerships that result in individually owned, income-restricted homes with strict caps on resale prices, equity increases and property alterations, keeping homes permanently affordable for future moderate-income buyers (similar to the Cottages at Mattituck).",
    color: "bg-lime",
  },
];

export default function FundPage() {
  return (
    <>
      {/* Hero collage */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-3xl md:grid-cols-3">
          <div className="col-span-2 flex flex-col justify-end bg-brand p-8 sm:p-12">
            <p className="text-lg font-bold tracking-wider text-sun uppercase sm:text-xl">
              Powered by the North Fork Housing Alliance
            </p>
            <h1 className="mt-4 font-display text-6xl leading-[0.9] font-bold sm:text-7xl lg:text-8xl">
              <span className="block text-white">Workforce</span>
              <span className="block text-sky">Housing</span>
              <span className="block text-sky">Fund</span>
            </h1>
          </div>
          {heroPhotos.map((p, i) => (
            // The first photo sits beside the title block: let it stretch to
            // the block's height so its bottom edge lines up at every width.
            <div key={p.src} className={`relative aspect-square ${i === 0 ? "md:aspect-auto" : ""}`}>
              <Image src={p.src} alt={p.alt} fill priority={i === 0} sizes="(min-width: 1280px) 410px, (min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* What it is */}
      <section id="what-it-is" className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
        <div>
          <SectionHeading eyebrow="What it is" title="A dedicated fund for the missing middle" />
          <ButtonLink href="/donate" variant="sun" arrow={false} className="mt-8">
            Donate
          </ButtonLink>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
          <p>
            The <strong className="text-ink">Workforce Housing Fund</strong> is
            established as a dedicated fund of the North Fork Housing
            Alliance for the preservation and development of affordable housing
            units serving support personnel and other essential members of the
            local workforce.
          </p>
          <p>
            The Fund is specifically designed to address the housing needs of
            families and individuals whose household income falls between{" "}
            <strong className="text-ink">eighty percent (80%) and one hundred twenty percent (120%)</strong>{" "}
            of the Area Median Income (AMI), a &ldquo;middle-income&rdquo; or
            &ldquo;workforce&rdquo; bracket that is frequently underserved by
            traditional affordable housing programs.
          </p>
        </div>
      </section>

      {/* The missing middle */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="max-w-5xl text-lg leading-relaxed text-ink sm:text-xl">
          The North Fork&rsquo;s &ldquo;missing middle&rdquo; are the working
          households who earn between 80% and 120% of the area median income:
          roughly $105,000 to $158,000 for a two-person household, or $131,000
          to $197,000 for a family of four. They earn too much for traditional
          subsidized housing, which mostly serves households below 80% AMI. But
          in a town where the average home now sells for about $1.2 million,
          they earn far too little to buy at market prices and there are far
          too few long-term rentals. These are the teachers, nurses, EMTs, Town
          employees, small business owners, and skilled tradespeople who keep
          the community running. Communities thrive when local employees can
          find stable housing.
        </p>
      </section>

      {/* Why we started it */}
      <section id="why" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why we started it" title="Communities run on people">
          Every service and industry, our environment, ecosystem and economy is
          impacted by housing. A vibrant, diverse, thriving and sustainable
          community relies on people for quality of life.
        </SectionHeading>
      </section>

      <PeopleStrip photos={fundStrip} />

      {/* How it works */}
      <section id="how-it-works" className="bg-sand">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="How it works" title="Program mechanisms" className="max-w-4xl">
            <p>
              The Fund operates through a multi-pronged development model
              designed to expand the supply of housing affordable to
              middle-income households earning 80-120% AMI.
            </p>
            <p className="mt-4">
              <strong className="text-ink">
                A primary goal of the Workforce Housing Fund is to acquire and
                preserve existing housing units
              </strong>{" "}
              (e.g. cottages and ranch homes with up to 1,200 sq. feet),
              including those currently operating as short-term rentals, and
              convert them into year-round rentals for qualified local workforce
              tenants. Where possible, we also plan to add an Accessory Dwelling
              Unit (ADU) on the property to maximize the number of rental
              properties available to local workforce tenants.
            </p>
          </SectionHeading>
          <ol className="mt-12 grid gap-5 lg:grid-cols-3">
            {mechanisms.map((m, i) => (
              <li key={m.title} className="flex flex-col rounded-3xl bg-white p-8">
                <div className="flex items-center justify-between">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${m.color}`}>
                    <m.icon className="h-7 w-7 text-ink" aria-hidden="true" />
                  </div>
                  <span className="font-display text-5xl font-bold text-sand-deep">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-bold text-brand-night">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-1.5">
        {workPhotos.map((p) => (
          <div key={p.src} className="relative aspect-square">
            <Image src={p.src} alt={p.alt} fill sizes="33vw" className="object-cover" />
          </div>
        ))}
      </section>

      {/* Outcomes */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <SectionHeading eyebrow="Intended outcomes" title="More homes. Stronger roots.">
            Through the acquisition of homes, property and the construction of
            ADUs, single and multi-family homes the Fund aims to increase the
            local supply of attainable rental housing, retain workers that
            support the local community, make productive and efficient use of
            residential property, and provide stable, energy-efficient quality
            housing to middle-income families and individuals who are being
            priced out of the area.
          </SectionHeading>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            <Image
              src="/images/fund/rendering-picket-gate.jpg"
              alt="Rendering of a garden path through a white picket gate into a neighborhood of cottage homes"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Funding sources + how to help */}
      <section id="help" className="bg-brand-night text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-base font-bold tracking-wider text-sun uppercase">Funding sources</p>
            <h2 className="mt-3 text-4xl font-bold">Capitalized by community</h2>
            <p className="mt-4 text-lg text-white/75">
              The Fund will be capitalized through fundraising drawing upon both
              private and public sources.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/15">
                <Users className="h-7 w-7 text-sky" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold">Private</h3>
                <p className="mt-1 text-white/75">
                  Donations, grants, corporate sponsorships and community-based
                  fundraising initiatives.
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/15">
                <Landmark className="h-7 w-7 text-sky" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold">Public</h3>
                <p className="mt-1 text-white/75">
                  Municipal funds, county and state housing grants, federal
                  program allocations and other governmental funding for
                  affordable and workforce housing.
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-3xl bg-sun p-8 text-ink sm:p-12">
            <Heart className="h-10 w-10" aria-hidden="true" />
            <h2 className="mt-5 text-4xl font-bold">How you can help</h2>
            <p className="mt-4 text-lg">
              Your gift helps keep the people who keep the North Fork running
              living here. Give, sponsor, or partner with us on a project.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/donate" variant="brand" arrow={false}>Donate</ButtonLink>
              <ButtonLink href="/work-with-us" variant="outline">Partner with us</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Renovate, rehabilitate, repurpose & revitalize */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading title="Renovate, Rehabilitate, Repurpose & Revitalize" className="max-w-4xl">
          <div className="space-y-4">
            <p>
              There are numerous solutions to mitigate our housing crisis,
              either through renovation, rehabilitation or repurposing of
              existing structures to create new small homes, additions or
              apartments.
            </p>
            <p>
              <strong className="text-ink">Rehabilitation</strong> makes a
              building usable or adaptable for modern needs while preserving its
              historical character and key features, whereas{" "}
              <strong className="text-ink">Renovation</strong> focuses on
              updating or improving a space to make it modern, functional, or
              appealing without prioritizing historical preservation.{" "}
              <strong className="text-ink">Repurposing</strong> a structure –
              often called adaptive reuse – is the process of giving an existing
              building or physical structure a new function rather than
              demolishing it and building from scratch. It preserves existing
              materials, lowers carbon emissions from demolition and new
              construction, and retains architectural character.
            </p>
            <p>
              <strong className="text-ink">Accessory Dwelling Units</strong>,
              also known as ADU&rsquo;s, can be brought online quickly to make a
              positive impact across the North Fork. They can be free-standing
              homes, connected but separate self-sufficient units or extensions
              of existing homes depending on zoning, septic requirements, need
              and budget.
            </p>
            <p>
              Some existing and in-progress examples of a variety of styles and
              sizes that can be seamlessly integrated into the community – in
              many cases looking like they have always been there – making
              minimal negative impact.
            </p>
          </div>
        </SectionHeading>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {examples.map((r) => (
            <div key={r.src} className="relative aspect-[3/2] overflow-hidden rounded-2xl">
              <Image src={r.src} alt={r.alt} fill sizes="(min-width: 1280px) 620px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
