import Link from "next/link";
import { certifications } from "../data/certifications";

const navigation = [
  {
    title: "OVERVIEW",
    links: [
      { label: "Home", href: "/" },
      { label: "Certifications", href: "/certification" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "EXPLORE",
    links: [
      { label: "Verify Certificate", href: "/validate_certificate" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      {
        label: "Feedback",
        href: "mailto:info@ace-cert.com?subject=Website%20Feedback",
      },
      { label: "Sitemap", href: "/sitemap.xml" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

const focusClass =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE34A] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(159_7_18)]";

const linkClass = `inline-flex min-h-7 items-center text-sm text-slate-200 transition-colors hover:text-[#FFE34A] hover:underline hover:underline-offset-2 motion-reduce:transition-none ${focusClass}`;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white px-2 py-2 font-sans sm:px-4 sm:py-4">
      <div className="relative mx-auto max-w-screen-2xl overflow-hidden rounded-2xl border border-slate-300 bg-[rgb(159_7_18)] px-5 pb-0 pt-7 text-white sm:px-8 sm:pt-9 lg:px-10 lg:pt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Work With Us
          </h2>
          <a
            href="mailto:info@ace-cert.com"
            className={`w-fit break-all text-base font-bold tracking-tight hover:underline hover:underline-offset-4 sm:text-lg ${focusClass}`}
          >
            info@ace-cert.com
          </a>
        </div>

        <div className="mt-9 flex flex-wrap gap-x-14 gap-y-8 sm:mt-12 sm:gap-x-20">
          {navigation.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className="text-xs font-bold tracking-wide sm:text-sm">
                {group.title}
              </h3>
              <ul className="mt-2 space-y-1">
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
        </div>

        <section
          aria-labelledby="more-certifications"
          className="mt-10 border-t border-white/25 pt-6"
        >
          <h3
            id="more-certifications"
            className="text-xs font-bold tracking-wide sm:text-sm"
          >
            MORE CERTIFICATIONS &amp; STANDARDS
          </h3>
          <p className="mt-3 text-sm leading-8 text-slate-200">
            {certifications.map((certification, index) => (
              <span key={certification.code}>
                <Link href={certification.href} className={linkClass}>
                  {certification.code}
                </Link>
                {index < certifications.length - 1 && (
                  <span aria-hidden="true">, </span>
                )}
              </span>
            ))}
          </p>
        </section>

        <div className="mt-8 border-t border-white/25 pt-4">
          <p className="text-xs text-slate-200">
            © {currentYear} ACE-CERT. All rights reserved.
          </p>
        </div>

        <div
          className="relative -mx-5 mt-4 h-[130px] overflow-hidden sm:-mx-8 sm:h-[180px] lg:-mx-10 lg:h-[230px]"
          aria-hidden="true"
        >
          <div
            className="absolute inset-x-0 bottom-[-0.16em] select-none whitespace-nowrap text-center font-black leading-none tracking-[-0.075em] text-white/[0.07]"
            style={{
              fontSize: "clamp(4.5rem, 15vw, 18rem)",
              WebkitTextStroke: "1.5px rgba(255,255,255,0.32)",
              paintOrder: "stroke fill",
            }}
          >
            ACE-CERT
          </div>
        </div>
      </div>
    </footer>
  );
}