import { SITE_NAME, SITE_URL, PARENT_COMPANY, absoluteUrl } from "./site";
import type { City, FAQ, Industry } from "./types";
import { OPERATIONS_PATH } from "@/content/en/site";

const ORG_ID = `${SITE_URL}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/icon.png"),
    description:
      "Hiring and recruitment for owner-run businesses, especially trade and service companies, plus outsourced business operations for owners who need more than hiring.",
    knowsLanguage: ["en", "es"],
    parentOrganization: { "@type": "Organization", name: PARENT_COMPANY, url: "https://echelonfox.com" },
  };
}

function service(name: string, description: string, audience: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", name: audience },
    availableLanguage: ["English", "Spanish"],
    url: absoluteUrl(path),
  };
}

export function homeServicesSchema() {
  const audience = "Owner-run businesses";
  return [
    service(
      "Hiring for growing businesses",
      "We find, screen and line up candidates for field and office roles. One flat monthly fee, no per-hire commissions.",
      audience,
      "/#hiring",
    ),
    service(
      "Outsourced Business Operations",
      "Outsourced office and operational support for trade and service businesses: customer calls, scheduling and dispatch, estimate follow-up and back-office administration, as an ongoing monthly service.",
      audience,
      OPERATIONS_PATH,
    ),
  ];
}

export function industryServiceSchema(i: Industry) {
  return service(
    i.schema?.name ?? `Hiring and office support for ${i.name.toLowerCase()} companies`,
    i.seo.description,
    i.schema?.audience ?? `${i.name} companies`,
    `/industries/${i.slug}/`,
  );
}

export function faqSchema(items: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function cityServiceSchema(c: City, path: string) {
  return {
    ...service(`Hiring for cleaning companies in ${c.region}`, c.seo.description, "Cleaning companies", path),
    areaServed: [{ "@type": "AdministrativeArea", name: c.region }, ...c.areas.map((a) => ({ "@type": "Place", name: a }))],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function articleSchema(
  a: { title: string; description: string; date: string; updated?: string },
  path: string,
  author?: { name: string; jobTitle?: string },
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    author: author
      ? { "@type": "Person", name: author.name, jobTitle: author.jobTitle, url: absoluteUrl("/about/"), worksFor: { "@id": ORG_ID } }
      : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl("/og.png"),
    inLanguage: "en",
  };
}

/** Service schema for the Outsourced Business Operations page, with each service area as an offer. */
export function operationsServiceSchema(o: {
  name: string;
  path: string;
  seo: { description: string };
  services: { groups: { title: string; points: string[] }[] };
}) {
  return {
    ...service(o.name, o.seo.description, "Trade and service businesses", o.path),
    serviceType: "Business operations outsourcing",
    alternateName: ["Back-office outsourcing for contractors", "Outsourced office management", "Contractor office support"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: o.name,
      itemListElement: o.services.groups.map((g) => ({
        "@type": "OfferCatalog",
        name: g.title,
        itemListElement: g.points.map((p) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: p },
        })),
      })),
    },
  };
}
