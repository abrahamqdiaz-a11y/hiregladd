import Link from "next/link";
import { site } from "@/content/en/site";
import { pageMetadata } from "@/lib/seo";
import { isPlaceholder, PARENT_COMPANY } from "@/lib/site";
import { Section, Placeholder } from "@/components/ui";
import { PageHero } from "@/components/PageHero";

/*
 * DRAFT: FOR OWNER REVIEW.
 * Written to cover the GDPR (EU/UK) transparency requirements (Articles 13 and 14)
 * for what this website actually does today. It is not legal advice.
 * Review it (ideally with a lawyer) before launch, and update LAST_UPDATED when you do.
 *
 * If you add analytics, ad pixels, embedded videos/maps, chat widgets or any other
 * third-party script, you will likely need a cookie consent banner AND an update here.
 */
const LAST_UPDATED = "November 30, 2026";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "How HireGladd collects, uses, shares and protects personal information, and the rights you have over it.",
  path: "/privacy/",
});

const linkClass = "font-medium text-accent underline underline-offset-2";

export default function PrivacyPage() {
  const email = [site.privacyEmail, site.contactEmail].find((e) => !isPlaceholder(e)) ?? null;
  const legalName = isPlaceholder(site.legalName) ? "HireGladd" : site.legalName;
  const address = isPlaceholder(site.postalAddress) ? null : site.postalAddress;

  const reachUs = email ? (
    <a href={`mailto:${email}`} className={linkClass}>{email}</a>
  ) : (
    <Link href="/contact/" className={linkClass}>our contact form</Link>
  );

  return (
    <>
      <PageHero title="Privacy policy" intro={`Last updated: ${LAST_UPDATED}`} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-10 text-lg [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_p]:mt-3 [&_p]:text-muted [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:text-muted [&_strong]:text-ink">
          <Placeholder>
            DRAFT FOR YOUR REVIEW. This isn&apos;t legal advice. Before launch: fill in <code>legalName</code>,{" "}
            <code>postalAddress</code> and <code>privacyEmail</code> in content/en/site.ts (GDPR requires them), check
            the retention periods and the &ldquo;Emails from us&rdquo; and &ldquo;Job seekers&rdquo; sections match
            what you really do, and ideally have a lawyer look it over. Edit it in app/privacy/page.tsx.
          </Placeholder>

          <div>
            <h2>Who we are</h2>
            <p>
              HireGladd (&ldquo;we&rdquo;, &ldquo;us&rdquo;) runs hiregladd.com. HireGladd is an {PARENT_COMPANY} company.
              This policy explains what personal information we collect, why, who we share it with, how long we keep it,
              and the rights you have over it.
            </p>
            <p>
              For the purposes of data protection law, including the EU and UK General Data Protection Regulation
              (&ldquo;GDPR&rdquo;), the data controller is <strong>{legalName}</strong>
              {address ? <>, {address}</> : null}. You can reach us about anything in this policy at {reachUs}.
            </p>
          </div>

          <div>
            <h2>What we collect</h2>

            <h3>When you fill out our contact form</h3>
            <ul>
              <li>Your name and company name</li>
              <li>Your industry and team size</li>
              <li>Your phone number and email address</li>
              <li>Anything you write in the message box</li>
            </ul>
            <p>
              These fields are needed for us to reply to you and set up a call. If you&apos;d rather not give them, you
              can still reach us{email ? <> by email at {reachUs}</> : null}, but we may not be able to help as quickly.
              Please don&apos;t send us sensitive information (such as health details) through the form.
            </p>

            <h3>When you unsubscribe</h3>
            <p>Your email address and, if you choose to give one, the reason you&apos;re unsubscribing.</p>

            <h3>When you book a call</h3>
            <p>
              If you use our booking link, the calendar tool collects the details you enter (usually your name, email
              address and the time you pick) and shares them with us.
            </p>

            <h3>When you visit the website</h3>
            <p>
              Our hosting provider automatically records basic technical information, such as your IP address, browser
              type, the page you asked for and the time. This is used to deliver the site and keep it secure. We
              don&apos;t use this information to identify you or build a profile of you.
            </p>
          </div>

          <div>
            <h2>Why we use it, and our legal basis</h2>
            <p>The GDPR requires us to have a legal basis for each use of your information. Ours are:</p>
            <ul>
              <li>
                <strong>Replying to you and setting up a call</strong>: taking steps at your request before entering into
                a contract with you, and our legitimate interest in answering business enquiries.
              </li>
              <li>
                <strong>Providing our services to you if you become a client</strong>: performing our contract with you.
              </li>
              <li>
                <strong>Sending occasional business emails about our services</strong>: our legitimate interest in
                telling businesses about services relevant to them. You can opt out at any time (see &ldquo;Emails from
                us&rdquo;).
              </li>
              <li>
                <strong>Honouring unsubscribe requests</strong>: our legal obligation and legitimate interest in making
                sure we don&apos;t email you again.
              </li>
              <li>
                <strong>Running and securing the website</strong>: our legitimate interest in keeping the site working
                and protecting it from abuse and spam.
              </li>
              <li>
                <strong>Keeping business and tax records, and handling legal claims</strong>: our legal obligations and
                our legitimate interest in protecting our business.
              </li>
            </ul>
            <p>
              Where we rely on legitimate interests, we&apos;ve weighed them against your rights, and you can object at
              any time (see &ldquo;Your rights&rdquo;).
            </p>
            <p>
              We don&apos;t sell your information, we don&apos;t share it with anyone for their own marketing, and we
              don&apos;t make decisions about you based solely on automated processing.
            </p>
          </div>

          <div>
            <h2>Emails from us</h2>
            <p>
              We may email business owners and managers about our services. When we do, we use business contact details
              that you gave us, or that are publicly available for your business (for example on your company website or
              in business directories). Every email tells you who we are and how to stop getting them.
            </p>
            <p>
              You can unsubscribe at any time on our <Link href="/unsubscribe/" className={linkClass}>unsubscribe
              page</Link>, by replying to any email, or by contacting us. We&apos;ll then keep your email address on a
              do-not-contact list, only so that we don&apos;t email you again.
            </p>
          </div>

          <div>
            <h2>Job seekers</h2>
            <p>
              We help our clients hire. If you apply for a job we&apos;re recruiting for, we use the information you send
              us (such as your name, contact details, work history and answers to screening questions) to assess your
              application and, if you&apos;re a good fit, share it with the client business that&apos;s hiring. We do
              this to take steps at your request towards a job and in our and our client&apos;s legitimate interest in
              filling the role. We never charge job seekers. You have the same rights described below.
            </p>
          </div>

          <div>
            <h2>Who else handles it</h2>
            <p>We share your information only with service providers who help us run our business:</p>
            <ul>
              <li>
                <strong>Netlify</strong>, which hosts this website and receives and stores contact and unsubscribe form
                submissions for us.
              </li>
              <li>
                <strong>Email, calendar and booking tools</strong> we use to reply to you and book calls.
              </li>
              <li>
                <strong>Professional advisers</strong>, such as accountants and lawyers, where needed.
              </li>
            </ul>
            <p>
              These providers may only use your information to provide their service to us, under contracts that require
              them to protect it. We may also disclose information if the law requires it, or as part of a sale or
              reorganisation of our business, in which case this policy would continue to apply.
            </p>
          </div>

          <div>
            <h2>International transfers</h2>
            <p>
              We&apos;re based in the United States, and some of our service providers (including Netlify) process data
              in the United States. If you&apos;re in the EU, the UK or Switzerland, this means your information is
              transferred outside your country. When that happens, we rely on recognised safeguards, such as the European
              Commission&apos;s Standard Contractual Clauses (and the UK addendum to them) or a provider&apos;s
              certification under the EU-U.S. Data Privacy Framework. You can ask us for more details.
            </p>
          </div>

          <div>
            <h2>How long we keep it</h2>
            <ul>
              <li>
                <strong>Contact form enquiries</strong> that don&apos;t lead to working together: up to 24 months after
                our last contact, then deleted.
              </li>
              <li>
                <strong>Client records</strong>: for as long as we work together, and then as long as tax and business
                record laws require (usually up to 7 years).
              </li>
              <li>
                <strong>Job applications</strong>: up to 12 months after the role is filled, unless you ask us to keep
                you in mind for future roles.
              </li>
              <li>
                <strong>Do-not-contact list</strong>: for as long as we send business emails, so that we keep respecting
                your choice.
              </li>
              <li>
                <strong>Hosting logs</strong>: kept by Netlify for a short period under its own retention rules.
              </li>
            </ul>
            <p>You can ask us to delete your information sooner (see below).</p>
          </div>

          <div>
            <h2>Your rights</h2>
            <p>Depending on where you live, you have the right to:</p>
            <ul>
              <li>
                <strong>Access</strong> the personal information we hold about you and get a copy of it
              </li>
              <li>
                <strong>Correct</strong> information that&apos;s wrong or incomplete
              </li>
              <li>
                <strong>Delete</strong> your information
              </li>
              <li>
                <strong>Restrict</strong> how we use it
              </li>
              <li>
                <strong>Object</strong> to our use of it based on legitimate interests, and to direct marketing at any
                time
              </li>
              <li>
                <strong>Data portability</strong>: receive the information you gave us in a common, machine-readable
                format, or have it sent to another company
              </li>
              <li>
                <strong>Withdraw your consent</strong> at any time, where we rely on it. This doesn&apos;t affect what we
                did before you withdrew it.
              </li>
            </ul>
            <p>
              To use any of these rights, contact us at {reachUs}. We&apos;ll reply within one month. We may need to
              confirm your identity first. Using your rights is free.
            </p>
            <p>
              If you&apos;re unhappy with how we&apos;ve handled your information, please tell us first so we can try to
              put it right. You also have the right to complain to a data protection authority, in particular in the
              country where you live or work, or where you think the problem happened. In the UK, this is the
              Information Commissioner&apos;s Office (ICO).
            </p>
          </div>

          <div>
            <h2>Cookies</h2>
            <p>
              This website doesn&apos;t use cookies or similar technologies to track you, and doesn&apos;t use analytics
              or advertising tools. Because of that, we don&apos;t show a cookie banner. If that changes, we&apos;ll update
              this policy and ask for your consent first where the law requires it.
            </p>
            <p>
              Our booking link opens a third-party calendar tool, which may set its own cookies. Its own privacy policy
              applies there.
            </p>
          </div>

          <div>
            <h2>How we protect it</h2>
            <p>
              This site is only served over an encrypted (HTTPS) connection. We limit access to your information to the
              people who need it, and we choose service providers that take security seriously. No system is perfectly
              secure, but we work to protect your information and will act quickly if something goes wrong.
            </p>
          </div>

          <div>
            <h2>Children</h2>
            <p>
              Our website and services are for businesses. They aren&apos;t aimed at children under 16, and we don&apos;t
              knowingly collect their information.
            </p>
          </div>

          <div>
            <h2>Changes to this policy</h2>
            <p>
              If we change this policy, we&apos;ll post the new version here and update the date at the top. If the
              changes are significant, we&apos;ll make that clear.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
