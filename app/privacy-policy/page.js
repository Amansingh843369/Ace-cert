import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata("/privacy-policy");

const policySections = [
  {
    id: "information-we-handle",
    title: "1. Information we handle",
    paragraphs: [
      "The information we handle depends on how you use ACE-CERT. Please do not send information that is not needed for your enquiry or certificate check.",
    ],
    bullets: [
      {
        title: "Contact enquiries.",
        text: "The contact form asks for your first name, email address, telephone number and message. Last name is optional. Submitting the form opens a pre-filled message in your device's email application; the website does not send the message by itself. We receive the information only if you choose to send that email. You can also contact us directly at info@ace-cert.com.",
      },
      {
        title: "Certificate verification.",
        text: "The verification tool asks for a company name, registered email address and certificate number. When you submit the form, your browser sends these details to our verification endpoint, which queries our Sanity-hosted certificate records and returns a matching certificate status and record details, if found. The endpoint does not intentionally create a separate enquiry or verification record.",
      },
      {
        title: "Basic technical information.",
        text: "When a website is requested, hosting, network or security providers may process technical information such as an IP address, browser and device details, requested pages, timestamps and error or security events to deliver and protect the service. The exact information and retention depend on the providers and hosting configuration.",
      },
    ],
  },
  {
    id: "how-we-use-information",
    title: "2. How we use information",
    paragraphs: [
      "We use information only where it is relevant to operating this website and our certification, inspection and training services. This may include:",
    ],
    bullets: [
      { text: "Responding to questions and requests that you send to ACE-CERT." },
      { text: "Checking a certificate against the information you provide and displaying the matching result." },
      { text: "Maintaining the security, availability and proper operation of the website." },
      { text: "Meeting legal, regulatory, audit or record-keeping requirements that apply to us." },
      { text: "Establishing, exercising or defending legal claims where necessary." },
    ],
    ending:
      "We do not use certificate verification details to build advertising profiles. This website does not currently offer a newsletter sign-up.",
  },
  {
    id: "lawful-basis",
    title: "3. Legal grounds for processing",
    paragraphs: [
      "Where UK data-protection law applies, the legal ground depends on the information and purpose. We may process information because it is necessary to respond to a request or take steps requested before entering into a service arrangement; because it supports our legitimate interests in operating the site, answering enquiries and preventing misuse; because we have a legal obligation; or, where required, because you have given consent. If we rely on consent, you can withdraw it, although this does not affect processing that took place before withdrawal.",
    ],
  },
  {
    id: "contact-and-verification",
    title: "4. Contact forms and certificate checks",
    paragraphs: [
      "Information typed into the contact form stays in your browser until you submit it. Submission opens your email application with a draft addressed to ACE-CERT. You choose whether to send it. If you send the message, it will be handled by the email providers involved in sending and receiving it, as well as by ACE-CERT.",
      "For certificate checks, the company name, registered email and certificate number are sent to our server so it can query the relevant certificate record. The API response is marked not to be cached. The site code does not intentionally save the submitted values as a new certificate record; however, infrastructure and service providers may keep technical logs under their own settings and policies.",
      "Please enter only information you are authorized to provide. A certificate result is a lookup response based on the submitted details; if you need help interpreting a result, contact us directly.",
    ],
  },
  {
    id: "cookies-and-tracking",
    title: "5. Cookies and similar technologies",
    paragraphs: [
      "The website's current application code does not add advertising pixels or analytics tags, and it does not use advertising cookies to follow you across other websites. Hosting, network or security providers may use technically necessary technologies or process request logs to deliver and protect the service. Their handling is governed by their own terms and privacy information.",
      "If we add analytics, advertising, or other non-essential tracking in the future, we will update this policy and provide any notices or choices required by law before that tracking is used.",
    ],
  },
  {
    id: "service-providers",
    title: "6. Who may receive information",
    paragraphs: [
      "We do not sell personal information. We may share it only as needed for the purposes described above, including with:",
    ],
    bullets: [
      { text: "ACE-CERT staff or authorized representatives who need it to handle your enquiry or verification request." },
      { text: "Sanity, which provides content-management and certificate-record services used by this website. Certificate-check details are sent to it for the record lookup." },
      { text: "Email providers involved when you choose to send an enquiry by email." },
      { text: "Website hosting, network delivery and security providers that help operate the website." },
      { text: "Professional advisers, regulators, law-enforcement bodies or other parties where disclosure is required or permitted by law, or is needed to protect rights and safety." },
    ],
    ending:
      "Some site images may be delivered by Sanity's image service or another image provider when an externally hosted image is used. A request to load that image may reveal technical information, such as your IP address, to the provider.",
  },
  {
    id: "international-transfers",
    title: "7. Processing in other countries",
    paragraphs: [
      "Our service providers may process information in countries outside the United Kingdom. Where personal information is transferred internationally, we will use a lawful transfer mechanism and appropriate safeguards where required by applicable data-protection law. Provider-specific details are available in the providers' privacy information.",
    ],
  },
  {
    id: "retention",
    title: "8. How long information is kept",
    paragraphs: [
      "We keep personal information only for as long as it is reasonably needed for the purpose for which it was provided, including responding to you, maintaining relevant business records, meeting legal obligations and resolving disputes. Enquiries sent by email are subject to the retention practices of our business email systems. Certificate verification requests are used to perform a lookup and are not intentionally saved by the website as new certificate records. Hosting and service-provider logs may have separate retention periods set by those providers.",
      "When information is no longer needed, it will be deleted or otherwise handled in accordance with applicable requirements and our operational retention practices.",
    ],
  },
  {
    id: "security",
    title: "9. Keeping information secure",
    paragraphs: [
      "We use appropriate technical and organizational measures intended to protect information against unauthorized access, loss, alteration or disclosure. Information submitted for certificate verification is sent to our server over the website connection and handled by the verification service. No method of transmission or storage is completely secure, so please use care when sending information online and avoid including sensitive personal details in a general enquiry.",
    ],
  },
  {
    id: "your-rights",
    title: "10. Your privacy rights",
    paragraphs: [
      "Depending on where you live and the law that applies, you may have the right to request access to personal information we hold about you, ask us to correct it, request deletion or restriction, object to certain processing, request a portable copy, or withdraw consent where consent is the basis for processing. These rights are subject to legal conditions and exceptions.",
      "To make a request, email info@ace-cert.com and describe what you need. We may ask for information to confirm your identity and locate the relevant records. You may also complain to the UK Information Commissioner's Office (ICO) if you believe your information has been handled unlawfully. The ICO explains how to raise a concern at ico.org.uk.",
    ],
  },
  {
    id: "external-links",
    title: "11. Links to other websites",
    paragraphs: [
      "This website may link to third-party websites or services. We do not control their content or privacy practices. When you follow an external link, review the privacy notice and terms provided by that service before sharing information with it.",
    ],
  },
  {
    id: "children",
    title: "12. Children's information",
    paragraphs: [
      "ACE-CERT's website and services are intended for organizations and professional users, not children. We do not knowingly seek personal information from children through this website. If you believe a child has sent us personal information, contact us so we can review the request.",
    ],
  },
  {
    id: "policy-updates",
    title: "13. Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy when our website, services or legal obligations change. The latest version will be published on this page, with its review date shown at the top. Please check back from time to time.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 font-sans sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <article className="mx-auto max-w-7xl">
        <header className="rounded-3xl border border-red-100 bg-gradient-to-br from-white via-white to-red-50/70 p-6 shadow-sm sm:p-10 lg:p-12">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="inline-flex min-h-9 max-w-full items-center gap-1.5 overflow-hidden rounded-full border border-red-100 bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm backdrop-blur-sm sm:min-h-10 sm:gap-2 sm:px-4 sm:text-sm">
              <li className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <Link href="/" className="transition-colors hover:text-red-700">
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-red-500 sm:h-4 sm:w-4" aria-hidden="true" />
              </li>
              <li>
                <span aria-current="page" className="text-red-700">Privacy Policy</span>
              </li>
            </ol>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-700 sm:text-sm">
            ACE-CERT | Privacy &amp; data protection
          </p>
          <h1 className="mt-3 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-4xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            ACE-CERT (ACE Certification Ltd.) operates ace-cert.com and is
            responsible for deciding how personal information described in
            this policy is used. We provide certification, inspection and
            training services. This policy explains what information may be
            handled when you browse the site, contact our team, or use
            certificate verification, and the choices available to you.
          </p>
          <p className="mt-5 text-sm font-medium text-slate-500">
            Last reviewed: 4 December 2026
          </p>
        </header>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              On this page
            </h2>
            <nav aria-label="Privacy Policy sections" className="mt-4">
              <ol className="space-y-2.5">
                {policySections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-sm leading-5 text-slate-600 transition-colors hover:text-red-700"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0">
            <section className="rounded-2xl border border-red-100 bg-red-50/70 p-5 sm:p-7">
              <h2 className="text-lg font-bold text-slate-900">
                In brief
              </h2>
              <p className="mt-2 leading-7 text-slate-700">
                The contact form prepares an email for you to send; certificate
                checks send the details you enter to our verification service
                for a record lookup. We do not sell personal information.
              </p>
            </section>

            <div className="mt-6 space-y-5">
              {policySections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:p-8"
                >
                  <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {section.title}
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mt-4 leading-7 text-slate-600">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="mt-4 space-y-3">
                      {section.bullets.map((bullet) => (
                        <li key={bullet.title || bullet.text} className="flex gap-3 leading-7 text-slate-600">
                          <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-red-600" />
                          <span>
                            {bullet.title && <strong className="font-semibold text-slate-800">{bullet.title} </strong>}
                            {bullet.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.ending && (
                    <p className="mt-4 leading-7 text-slate-600">{section.ending}</p>
                  )}
                </section>
              ))}
            </div>

            <section className="mt-6 rounded-2xl bg-[#0B1739] p-6 text-white sm:p-8">
              <h2 className="text-xl font-bold sm:text-2xl">
                Questions or a privacy request?
              </h2>
              <p className="mt-3 max-w-3xl leading-7 text-white/80">
                Contact ACE-CERT and tell us how we can help. Please do not
                include sensitive information unless it is necessary for your
                request.
              </p>
              <a
                href="mailto:info@ace-cert.com"
                className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#0B1739] transition-colors hover:bg-red-50"
              >
                Email info@ace-cert.com
              </a>
              <address className="mt-5 not-italic leading-6 text-white/70">
                11-12 St. Andrew Square, Edinburgh, EH2 2AF, United Kingdom
              </address>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
