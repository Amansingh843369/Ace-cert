import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { faqs } from "../../components/siteData";
import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata("/faq");

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-red-50 px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
        <div className="relative mx-auto max-w-7xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-red-700">
            ACE-CERT help
          </p>
          <h1 className="mx-auto mt-3 max-w-4xl text-4xl font-extrabold tracking-tight text-[#0B1739] sm:text-5xl lg:text-6xl">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Answers to common questions about our services, certification
            enquiries, certificate verification, and training.
          </p>
        </div>
      </section>

      <section
        aria-label="Frequently asked questions"
        className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
      >
        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors open:border-red-200 sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-base font-bold text-[#0B1739] marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-4 sm:text-lg">
                <span>{faq.q}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-red-600 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-4 max-w-4xl border-t border-slate-100 pt-4 leading-7 text-slate-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5 rounded-3xl bg-[#0B1739] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Still have a question?
            </h2>
            <p className="mt-2 max-w-2xl leading-7 text-white/80">
              Tell us what your organization needs and our team will help you
              find the right information.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1739]"
          >
            Contact ACE-CERT
          </Link>
        </div>
      </section>
    </main>
  );
}
