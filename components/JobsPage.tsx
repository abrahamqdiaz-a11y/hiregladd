import Link from "next/link";
import { jobsEn, jobsEs, type JobsCopy } from "@/content/jobs";
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { Container, Section, H2, IconBadge, ButtonLink, CheckList } from "./ui";
import { FaqList } from "./sections";
import { ApplyForm } from "./ApplyForm";
import { JsonLd } from "./JsonLd";
import { Icon } from "./Icon";

/** hreflang pairs shared by both language versions. x-default is the English page. */
const jobsLanguages = { en: jobsEn.path, es: jobsEs.path, "x-default": jobsEn.path };

export function jobsMetadata(copy: JobsCopy) {
  return pageMetadata({
    title: copy.seo.title,
    description: copy.seo.description,
    path: copy.path,
    absoluteTitle: true,
    locale: copy.lang === "es" ? "es_US" : "en_US",
    languages: jobsLanguages,
  });
}

export function jobsThanksMetadata(copy: JobsCopy) {
  return pageMetadata({
    title: copy.thanks.seo.title,
    description: copy.thanks.seo.description,
    path: copy.thanksPath,
    noindex: true,
    locale: copy.lang === "es" ? "es_US" : "en_US",
  });
}

function LangSwitch({ copy, dark = false }: { copy: JobsCopy; dark?: boolean }) {
  return (
    <Link
      href={copy.switchLang.href}
      hrefLang={copy.switchLang.hrefLang}
      lang={copy.switchLang.hrefLang}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-base font-bold ${
        dark ? "border-white/30 text-white hover:border-white hover:bg-white/10" : "border-accent text-accent hover:bg-accent-soft"
      }`}
    >
      <Icon name="chat" className="h-5 w-5" />
      {copy.switchLang.label}
    </Link>
  );
}

/** The job seeker page. One template for /jobs/ and /es/trabajos/; copy lives in content/jobs.ts. */
export function JobsPage({ copy }: { copy: JobsCopy }) {
  return (
    <div lang={copy.lang}>
      <section aria-labelledby="page-heading" className="hero-dark on-dark text-white">
        <Container className="py-14 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-accent-glow">
              <span aria-hidden="true" className="h-0.5 w-6 rounded bg-accent-glow" />
              {copy.hero.eyebrow}
            </p>
            <LangSwitch copy={copy} dark />
          </div>
          <h1 id="page-heading" className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight sm:text-6xl">
            {copy.hero.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">{copy.hero.subhead}</p>
          <CheckList items={copy.hero.points} dark className="mt-8 text-lg sm:flex sm:gap-8 sm:space-y-0" />
          <ButtonLink href="#apply" variant="inverse" className="mt-10">
            {copy.hero.cta}
            <Icon name="arrow" className="h-5 w-5 rotate-90" />
          </ButtonLink>
        </Container>
      </section>

      <Section labelledBy="work-heading">
        <H2 id="work-heading">{copy.work.heading}</H2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {copy.work.items.map((w) => (
            <div key={w.title} className="flex gap-4 rounded-2xl border border-line bg-white p-6 shadow-sm">
              <IconBadge name={w.icon} />
              <div>
                <h3 className="text-xl font-extrabold">{w.title}</h3>
                <p className="mt-1 text-lg text-muted">{w.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="wash" labelledBy="steps-heading">
        <H2 id="steps-heading">{copy.steps.heading}</H2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {copy.steps.items.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl font-extrabold">{s.title}</h3>
              <p className="mt-2 text-lg text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="apply" tone="dots" labelledBy="apply-heading" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-6 shadow-xl shadow-accent/5 sm:p-10">
          <h2 id="apply-heading" className="text-3xl font-extrabold sm:text-4xl">{copy.formIntro.heading}</h2>
          <p className="mt-2 text-base text-muted">{copy.formIntro.body}</p>
          <div className="mt-8">
            <ApplyForm copy={copy} />
          </div>
          <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-muted">{copy.eeo}</p>
        </div>
      </Section>

      <FaqList heading={copy.faq.heading} items={copy.faq.items} eyebrow={null} aside={null} />

      <Container className="py-10">
        <LangSwitch copy={copy} />
      </Container>

      <JsonLd data={faqSchema(copy.faq.items)} />
    </div>
  );
}

export function JobsThanksPage({ copy }: { copy: JobsCopy }) {
  return (
    <div lang={copy.lang}>
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white">
            <Icon name="check" className="h-8 w-8" />
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">{copy.thanks.heading}</h1>
          {copy.thanks.body.map((p) => (
            <p key={p} className="mt-5 text-lg text-muted sm:text-xl">{p}</p>
          ))}
          <div className="mt-10">
            <ButtonLink href="/" variant="secondary">{copy.thanks.back}</ButtonLink>
          </div>
        </div>
      </Container>
    </div>
  );
}
