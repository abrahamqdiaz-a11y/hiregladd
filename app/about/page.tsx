import Link from "next/link";
import { about } from "@/content/en/site";
import { pageMetadata } from "@/lib/seo";
import { isPlaceholder } from "@/lib/site";
import { Section, H2, Eyebrow, IconBadge, Placeholder } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/sections";
import { Icon } from "@/components/Icon";

export const metadata = pageMetadata({
  title: about.seo.title,
  description: about.seo.description,
  path: "/about/",
});

export default function AboutPage() {
  const { story, who, process, beliefs, notUs, services, jobSeekers, founder, cta } = about;
  const bioReady = !isPlaceholder(founder.bio) && !isPlaceholder(founder.name);

  return (
    <>
      <PageHero eyebrow="About us" title={about.heading} intro={about.intro} />

      {/* Story */}
      <Section labelledBy="story-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <Eyebrow>{story.eyebrow}</Eyebrow>
            <H2 id="story-heading">{story.heading}</H2>
          </div>
          <div className="space-y-5">
            {story.body.map((p) => (
              <p key={p} className="text-lg text-muted sm:text-xl">{p}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* Who we work with */}
      <Section tone="wash" labelledBy="who-heading">
        <Eyebrow>{who.eyebrow}</Eyebrow>
        <H2 id="who-heading">{who.heading}</H2>
        <p className="mt-5 max-w-2xl text-lg text-muted">{who.body}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {who.items.map((w) => (
            <div key={w.title} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <IconBadge name={w.icon} />
              <h3 className="mt-4 text-xl font-extrabold">{w.title}</h3>
              <p className="mt-2 text-muted">{w.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How we hire */}
      <Section labelledBy="process-heading">
        <Eyebrow>{process.eyebrow}</Eyebrow>
        <H2 id="process-heading">{process.heading}</H2>
        <ol className="mt-10 space-y-4">
          {process.steps.map((s, i) => (
            <li key={s.title} className="flex gap-5 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
              <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-accent text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl font-extrabold">{s.title}</h3>
                <p className="mt-2 text-lg text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Beliefs */}
      <Section tone="night" labelledBy="beliefs-heading">
        <Eyebrow dark>{beliefs.eyebrow}</Eyebrow>
        <H2 id="beliefs-heading">{beliefs.heading}</H2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {beliefs.items.map((b) => (
            <div key={b.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <IconBadge name={b.icon} dark />
              <h3 className="mt-4 text-xl font-extrabold">{b.title}</h3>
              <p className="mt-2 text-white/75">{b.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* What we're not */}
      <Section labelledBy="notus-heading">
        <Eyebrow>{notUs.eyebrow}</Eyebrow>
        <H2 id="notus-heading">{notUs.heading}</H2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {notUs.items.map((n) => (
            <div key={n.title} className="rounded-2xl border border-line bg-wash p-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-accent ring-1 ring-line">
                <Icon name="x" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-xl font-extrabold">{n.title}</h3>
              <p className="mt-2 text-muted">{n.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Services + founder */}
      <Section tone="wash" labelledBy="services-heading">
        <div className="mx-auto max-w-3xl space-y-14">
          <div>
            <Eyebrow>{services.eyebrow}</Eyebrow>
            <H2 id="services-heading">{services.heading}</H2>
            {services.body.map((p) => (
              <p key={p} className="mt-4 text-lg text-muted">{p}</p>
            ))}
            <Link href={services.link.href} className="mt-4 inline-flex items-center gap-2 text-lg font-bold text-accent hover:text-accent-dark">
              {services.link.label}
              <Icon name="arrow" className="h-5 w-5" />
            </Link>
          </div>

          {bioReady ? (
            <div>
              <H2>{founder.heading}</H2>
              <p className="mt-4 text-lg font-semibold">
                {founder.name}
                {!isPlaceholder(founder.role) && <span className="font-normal text-muted">, {founder.role}</span>}
              </p>
              <p className="mt-3 text-lg text-muted">{founder.bio}</p>
            </div>
          ) : (
            <Placeholder>
              {founder.heading}: add your name, title and bio in content/en/site.ts → about.founder. This section
              stays hidden on the live site until you fill it in.
            </Placeholder>
          )}

          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <h2 className="flex items-center gap-3 text-2xl font-extrabold">
              <Icon name="users" className="h-7 w-7 text-accent" />
              {jobSeekers.heading}
            </h2>
            <p className="mt-3 text-lg text-muted">{jobSeekers.body}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {jobSeekers.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  lang={"lang" in l ? l.lang : undefined}
                  className="inline-flex items-center gap-2 text-lg font-bold text-accent hover:text-accent-dark"
                >
                  {l.label}
                  <Icon name="arrow" className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <CtaBand heading={cta.heading} body={cta.body} />
    </>
  );
}
