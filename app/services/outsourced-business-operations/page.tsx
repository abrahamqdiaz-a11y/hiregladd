import Link from "next/link";
import { operations, site } from "@/content/en/site";
import { pageMetadata } from "@/lib/seo";
import { pageExists } from "@/lib/pages";
import { operationsServiceSchema, faqSchema, breadcrumbSchema } from "@/lib/schema";
import { Container, Section, H2, Eyebrow, ButtonLink, IconBadge, CheckList } from "@/components/ui";
import { HowItWorks, FaqList, CtaBand, FeatureGrid } from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";

/** Content comes from content/en/site.ts → operations. */

export const metadata = pageMetadata({
  title: operations.seo.title,
  description: operations.seo.description,
  path: operations.path,
});

/** Contact form link with "Outsourced business operations" preselected. */
const CONTACT_HREF = "/contact/?service=operations";

export default function OperationsPage() {
  const { hero, extension, services, industries, pricing, hiring, faq, cta } = operations;

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="hero-dark on-dark overflow-hidden text-white">
        <Container className="relative py-16 sm:py-24 lg:py-28">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 text-white/[0.06] lg:block"
          >
            <Icon name="inbox" className="h-[26rem] w-[26rem]" strokeWidth={1} />
          </span>
          <p className="relative inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold">
            <Icon name="inbox" className="h-4 w-4 text-accent-glow" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-heading" className="relative mt-6 max-w-4xl text-[2.6rem] font-extrabold leading-[1.05] sm:text-7xl">
            {hero.headline}{" "}
            <span className="bg-gradient-to-r from-accent-glow to-white bg-clip-text text-transparent">
              {hero.headlineAccent}
            </span>
          </h1>
          <p className="relative mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">{hero.subhead}</p>
          <div className="relative mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={CONTACT_HREF} variant="inverse">
              {site.ctaLabel}
              <Icon name="arrow" className="h-5 w-5" />
            </ButtonLink>
            <ButtonLink href={`#${services.id}`} variant="ghost-dark">
              {hero.secondaryCta}
            </ButtonLink>
          </div>
          <ul className="relative mt-9 flex flex-wrap gap-x-6 gap-y-2 text-base font-semibold text-white/85">
            {hero.points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Icon name="check" className="h-5 w-5 text-accent-glow" />
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* An extension of your business */}
      <Section labelledBy="extension-heading">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>{extension.eyebrow}</Eyebrow>
            <H2 id="extension-heading">{extension.heading}</H2>
          </div>
          <div className="space-y-4 lg:pt-10">
            {extension.body.map((p) => (
              <p key={p} className="text-lg text-muted">{p}</p>
            ))}
          </div>
        </div>
        <FeatureGrid items={extension.items} cols={4} />
      </Section>

      {/* Service categories */}
      <Section tone="dots" labelledBy="services-heading" id={services.id}>
        <div className="max-w-3xl">
          <Eyebrow>{services.eyebrow}</Eyebrow>
          <H2 id="services-heading">{services.heading}</H2>
          <p className="mt-5 text-lg text-muted sm:text-xl">{services.intro}</p>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.groups.map((g) => (
            <li key={g.title} className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-4">
                <IconBadge name={g.icon} size="lg" />
                <h3 className="text-2xl font-extrabold leading-tight">{g.title}</h3>
              </div>
              <p className="mt-4 text-muted">{g.body}</p>
              <CheckList items={g.points} className="mt-5 font-semibold" />
            </li>
          ))}
          <li className="on-dark flex flex-col justify-between rounded-2xl bg-gradient-to-br from-accent to-accent-dark p-6 text-white sm:p-8">
            <div>
              <h3 className="text-2xl font-extrabold leading-tight">Not sure where to start?</h3>
              <p className="mt-3 text-white/85">
                Tell us what takes up most of your time in the office. We&apos;ll suggest what to hand off first.
              </p>
            </div>
            <ButtonLink href={CONTACT_HREF} variant="inverse" className="mt-6 self-start">
              {site.ctaLabel}
              <Icon name="arrow" className="h-5 w-5" />
            </ButtonLink>
          </li>
        </ul>
      </Section>

      {/* Industries */}
      <Section labelledBy="industries-heading">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Eyebrow>{industries.eyebrow}</Eyebrow>
            <H2 id="industries-heading">{industries.heading}</H2>
            <p className="mt-5 text-lg text-muted sm:text-xl">{industries.body}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {industries.list.map((i) => (
              <li key={i.name}>
                {i.href && pageExists(i.href) ? (
                  <Link
                    href={i.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-accent-line bg-accent-soft px-4 py-2 text-base font-semibold text-accent-dark hover:border-accent hover:bg-white"
                  >
                    {i.name}
                    <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                ) : (
                  <span className="inline-flex rounded-full border border-accent-line bg-accent-soft px-4 py-2 text-base font-semibold text-accent-dark">
                    {i.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* How it works */}
      <HowItWorks tone="wash" showButton={false} content={operations.howItWorks} />

      {/* Pricing model */}
      <Section labelledBy="pricing-heading" id="pricing">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div>
            <Eyebrow>{pricing.eyebrow}</Eyebrow>
            <H2 id="pricing-heading">{pricing.heading}</H2>
            <p className="mt-5 text-lg text-muted sm:text-xl">{pricing.body}</p>
            <ButtonLink href={CONTACT_HREF} className="mt-8">
              {pricing.button}
              <Icon name="arrow" className="h-5 w-5" />
            </ButtonLink>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-xl font-extrabold">{pricing.factorsHeading}</h3>
            <CheckList items={pricing.factors} className="mt-5 text-lg" />
          </div>
        </div>
      </Section>

      {/* Cross-link to hiring, the primary service */}
      <section aria-labelledby="hiring-heading" className="bg-paper pb-16 sm:pb-24">
        <Container>
          <div className="on-dark relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent-dark p-6 text-white sm:p-10 md:flex md:items-center md:justify-between md:gap-12">
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />
            <div className="relative flex items-start gap-4 md:max-w-2xl">
              <IconBadge name={hiring.icon} dark />
              <div>
                <h2 id="hiring-heading" className="text-3xl font-extrabold sm:text-4xl">{hiring.heading}</h2>
                <p className="mt-2 text-lg text-white/85">{hiring.body}</p>
              </div>
            </div>
            <ButtonLink href={hiring.href} variant="inverse" className="relative mt-8 flex-none md:mt-0">
              {hiring.button}
              <Icon name="arrow" className="h-5 w-5" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <FaqList heading={faq.heading} items={faq.items} aside={null} />
      <CtaBand heading={cta.heading} body={cta.body} href={CONTACT_HREF} />

      <JsonLd
        data={[
          operationsServiceSchema(operations),
          faqSchema(faq.items),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: operations.name, path: operations.path },
          ]),
        ]}
      />
    </>
  );
}
