import Link from "next/link";
import { certifications } from "../data/certifications";

const isoCertifications = certifications.filter(
  (certification) => certification.type === "ISO STANDARD",
);
const ceCertification = certifications.find(
  (certification) => certification.code === "CE",
);
const isoCertificationsWithCe = isoCertifications.flatMap((certification) =>
  certification.code === "ISO 22716" && ceCertification
    ? [certification, ceCertification]
    : [certification],
);
const isoCertificationsByColumn = Array.from({ length: 5 }, (_, column) =>
  isoCertifications
    .filter((_, index) => index % 5 === column)
    .flatMap((certification) =>
      certification.code === "ISO 22716" && ceCertification
        ? [certification, ceCertification]
        : [certification],
    ),
);
const otherCertifications = certifications.filter(
  (certification) =>
    certification.type !== "ISO STANDARD" &&
    certification.code !== "CE",
);

const navigation = [
  {
    title: "OVERVIEW",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Verify Certificate", href: "/validate_certificate" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      {
        label: "Feedback",
        href: "mailto:info@ace-cert.com?subject=Website%20Feedback",
      },
      { label: "Sitemap", href: "/sitemap.xml" },
    ],
  },
];

const focusClass =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F0712] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-100";

const linkClass = `inline-flex min-h-7 items-center text-sm text-slate-700 transition-colors hover:text-[#9F0712] hover:underline hover:underline-offset-2 motion-reduce:transition-none ${focusClass}`;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white px-2 py-2 font-sans sm:px-4 sm:py-4">
      <div className="relative mx-auto max-w-screen-2xl overflow-hidden rounded-2xl border border-slate-300 bg-slate-100 px-5 pb-0 pt-7 text-slate-900 sm:px-8 sm:pt-9 lg:px-10 lg:pt-10">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-30 z-0 h-[150px] overflow-hidden sm:h-[210px] lg:h-[280px]"
          aria-hidden="true"
          style={{ containerType: "inline-size" }}
        >
          <div
            className="absolute inset-x-0 bottom-[-0.14em] select-none whitespace-nowrap text-center font-black leading-none tracking-[-0.075em] text-white"
            style={{ fontSize: "clamp(3rem, 20cqw, 18rem)" }}
          >
            ACE-CERT
          </div>
        </div>

        <div className="relative z-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Work With Us
            </h2>
            <a
              href="mailto:info@ace-cert.com"
              className={`w-fit break-all text-base font-bold tracking-tight hover:text-[#9F0712] hover:underline hover:underline-offset-4 sm:text-lg ${focusClass}`}
            >
              info@ace-cert.com
            </a>
          </div>

          <div className="mt-8 grid min-w-0 gap-8 sm:mt-10 sm:gap-10 lg:mt-12 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-x-10 xl:gap-x-14">
            {navigation.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h3 className="text-xs font-bold tracking-wide sm:text-sm">
                  {group.title}
                </h3>
                <ul className="mt-2 grid grid-cols-2 gap-x-5 gap-y-1 sm:grid-cols-1">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("mailto:") ? (
                        <a href={link.href} className={linkClass}>
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className={linkClass}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <section aria-labelledby="more-certifications">
              <h3
                id="more-certifications"
                className="text-xs font-bold tracking-wide sm:text-sm"
              >
                MORE CERTIFICATIONS &amp; STANDARDS
              </h3>
              <div className="mt-2 grid min-w-0 gap-x-4 gap-y-1 xl:grid-cols-6">
                <ul className="grid grid-cols-2 gap-x-3 gap-y-1 min-[481px]:grid-cols-3 sm:gap-x-4 md:grid-cols-4 xl:hidden">
                  {isoCertificationsWithCe.map((certification) => (
                    <li key={certification.code} className="min-w-0">
                      <Link href={certification.href} className={`${linkClass} max-w-full break-words`}>
                        {certification.code}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="hidden xl:col-span-5 xl:grid xl:grid-cols-5 xl:gap-x-4">
                  {isoCertificationsByColumn.map((column, columnIndex) => (
                    <ul key={columnIndex} className="grid min-w-0 content-start gap-y-1">
                      {column.map((certification) => (
                        <li key={certification.code}>
                          <Link href={certification.href} className={linkClass}>
                            {certification.code}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
                <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 min-[481px]:grid-cols-3 sm:gap-x-4 xl:mt-0 xl:grid-cols-1">
                  {otherCertifications.map((certification) => (
                    <li key={certification.code} className="min-w-0">
                      <Link href={certification.href} className={`${linkClass} max-w-full break-words`}>
                        {certification.code}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          <div className="mt-7 border-t border-slate-300 pt-4 sm:mt-8">
            <p className="text-xs text-slate-600">
              © {currentYear} ACE-CERT. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}