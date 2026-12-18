'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  PackageCheck,
  ShieldCheck,
  Target,
  TestTube2,
  TrendingUp,
  UsersRound,
  Workflow,
} from 'lucide-react';
import CertificationHeroTitle from '../../components/CertificationHeroTitle';
import CertificationImportanceSection from '../../components/CertificationImportanceSection';
import { mergeCertificationPillars, useCertificationContent } from '../../lib/sanity/useCertificationContent';

export default function CeCertificationPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const certification = useCertificationContent();

  const benefits = [
    'Confirm compliance with applicable EU rules',
    'Support access to the European Economic Area',
    'Strengthen product safety and traceability',
    'Improve technical documentation',
    'Build customer and distributor confidence',
    'Reduce market surveillance risks',
    'Support consistent conformity processes',
     'Demonstrate commitment to quality and safety',
  ];

  const pillars = [
    { id: '01', title: 'Identify Applicable Rules', desc: 'Determine every EU directive or regulation that applies to the product.', icon: Target },
    { id: '02', title: 'Define Essential Requirements', desc: 'Assess health, safety, electromagnetic, environmental and performance requirements.', icon: ShieldCheck },
    { id: '03', title: 'Control Product Design', desc: 'Use validated design controls, risk assessment and applicable product standards.', icon: Workflow },
    { id: '04', title: 'Test and Verify', desc: 'Complete testing, calculations or inspections using competent laboratories where required.', icon: TestTube2 },
    { id: '05', title: 'Prepare Technical Documentation', desc: 'Maintain drawings, specifications, risk assessments, reports and evidence of conformity.', icon: FileCheck2 },
    { id: '06', title: 'Choose the Conformity Route', desc: 'Follow self-declaration or notified-body involvement when the applicable legislation requires it.', icon: UsersRound },
     
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#fffdfd] font-sans text-slate-900 selection:bg-red-200 selection:text-red-900">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-red-100/50 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-[28%] h-[460px] w-[460px] rounded-full bg-rose-100/40 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl space-y-20 px-4 py-8 md:space-y-24 md:px-6 md:py-12 lg:space-y-28 lg:px-12 lg:py-16">
        <section aria-labelledby="ce-title">
          <div className="mb-8 flex flex-col items-center text-center md:mb-10">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-red-100 bg-white/90 px-4 py-2 text-xs font-semibold text-red-800 shadow-[0_4px_16px_rgba(127,29,29,0.06)] md:mb-6 md:text-sm">
              <span className="relative flex h-2.5 w-2.5 rounded-full bg-[#C10007]" />
              {certification?.heroBadge || 'European Market Compliance'}
            </div>

            <h1 id="ce-title" className="mb-4 max-w-4xl text-balance text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] text-[#111827] sm:text-5xl md:text-6xl lg:text-5xl xl:text-[3.5rem]">
              {certification?.heroTitle ? (
                <CertificationHeroTitle title={certification.heroTitle} highlightClass="text-[#C10007]" />
              ) : (
                <>CE Marking <span className="text-[#C10007]">Certification</span></>
              )}
            </h1>
            <h2 className="max-w-3xl px-2 text-pretty text-base font-medium leading-relaxed text-[#526581] sm:text-lg md:text-xl">
              {certification?.heroDescription || 'A structured conformity-assessment route for placing applicable products on the European Economic Area market.'}
            </h2>
          </div>

          <article className="relative flex flex-col items-center gap-7 overflow-hidden rounded-[1.75rem] border border-red-100/90 bg-white/95 p-5 shadow-[0_18px_60px_rgba(17,24,39,0.07)] sm:rounded-[2rem] sm:p-7 md:gap-10 md:p-9 lg:flex-row lg:items-stretch lg:gap-12 lg:rounded-[2.25rem] lg:p-11">
            <div aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent" />
            <div className="order-1 flex w-full justify-center lg:items-stretch lg:w-[46%]">
              <figure className="relative aspect-[4/3] w-full max-w-[520px] overflow-hidden rounded-2xl bg-slate-50 ring-1 ring-black/5 sm:rounded-[1.5rem] lg:aspect-auto lg:h-full">
                <Image
                  src="/ce-marking-compliance.webp"
                  alt="ACE-CERT CE Marking compliance support"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
              </figure>
            </div>

            <div className="order-2 flex w-full flex-col justify-center gap-5 text-center lg:w-[54%] lg:justify-between lg:text-left">
              <h3 className="relative mx-auto inline-block text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl md:text-[2rem] lg:mx-0 lg:text-4xl">
                {certification?.introTitle || 'What is CE Marking?'}
                <span aria-hidden="true" className="absolute -bottom-3 left-1/2 h-1 w-14 -translate-x-1/2 rounded-full bg-[#C10007] lg:left-0 lg:translate-x-0" />
              </h3>
              <div className="mt-2 space-y-4 text-justify text-sm leading-7 text-[#526581] sm:text-base md:text-[17px] md:leading-8">
                <p>
                  {certification?.introParagraphs?.[0] || 'CE Marking is the manufacturer’s declaration that a product meets applicable European Union requirements for health, safety and environmental protection. It allows eligible products to be traded within the European Economic Area.'}
                </p>
                <p>
                  {certification?.introParagraphs?.[1] || 'Requirements vary by product category. The conformity process may include risk analysis, product testing, technical file preparation, application of harmonised standards, involvement of a notified body and an EU Declaration of Conformity.'}
                </p>
              </div>
              <div className="mt-2 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="group inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#C10007] px-7 py-3.5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(193,0,7,0.2)] transition-all hover:-translate-y-0.5 hover:bg-red-800 sm:w-auto sm:text-base"
                >
                  Discuss CE Marking
                  <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">-&gt;</span>
                </button>
              </div>
            </div>
          </article>
        </section>

        <CertificationImportanceSection
          id="ce-importance"
          title="CE Marking"
          certification={certification}
          description="CE Marking helps manufacturers demonstrate a disciplined conformity process and identify the legal, technical and documentary requirements applicable to their products."
          benefits={benefits}
        />

        <section aria-labelledby="ce-process-title" className="space-y-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-red-700">Conformity process</p>
            <h2 id="ce-process-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
              Six <span className="text-[#C10007]">Pillars  of  Ce Marking</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mergeCertificationPillars(certification?.pillars, pillars).map((pillar, index) => (
              <article
                key={pillar.id}
                className={`relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-1 hover:border-red-200 hover:shadow-[0_20px_45px_rgba(127,29,29,0.10)] ${index === 6 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-700 ring-1 ring-red-100">
                    <pillar.icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <span className="text-xs font-bold tracking-[0.18em] text-slate-400">STEP {pillar.id}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{pillar.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="ce-benefits-title" className="space-y-10">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-5 inline-flex rounded-full border border-red-100 bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.18em] text-red-700 shadow-sm">
              Value Proposition
            </span>
            <h2 id="ce-benefits-title" className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
              Benefits of <span className="text-[#C10007]">CE Marking</span>
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-[#526581] sm:text-base md:text-lg md:leading-8">
              CE Marking demonstrates that applicable products meet European health, safety and environmental requirements, helping manufacturers improve trust and market access.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                label: 'Compliance',
                title: 'For Product Safety',
                items: ['Applicable EU requirement assessment', 'Structured risk management', 'Product testing and verification', 'Technical documentation control', 'EU Declaration of Conformity'],
              },
              {
                icon: Globe2,
                label: 'Market Access',
                title: 'For European Trade',
                items: ['Supports placement in the EEA market', 'Improves distributor confidence', 'Strengthens procurement readiness', 'Supports consistent product identification'],
              },
              {
                icon: TrendingUp,
                label: 'Business Growth',
                title: 'For Manufacturers',
                items: ['Competitive market advantage', 'Reduced conformity concerns', 'Improved brand credibility', 'Better traceability preparation', 'Sustainable compliance processes'],
              },
            ].map((card, index) => (
              <article
                key={card.title}
                className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-[0_12px_36px_rgba(15,23,42,0.055)] transition-all duration-300 hover:-translate-y-2 hover:border-red-200 hover:shadow-[0_26px_65px_rgba(127,29,29,0.13)]"
              >
                <div className="mb-7 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-700 ring-1 ring-red-100">
                    <card.icon className="h-7 w-7" strokeWidth={1.8} />
                  </div>
                  <span className="rounded-full border border-red-100 bg-red-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-red-700">
                    0{index + 1} / 03
                  </span>
                </div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-red-700">{card.label}</p>
                <h3 className="mb-5 text-xl font-extrabold tracking-tight text-slate-900 md:text-2xl">{card.title}</h3>
                <div className="mb-5 h-px w-full bg-gradient-to-r from-red-200 via-red-100 to-transparent" />
                <ul className="space-y-3">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-700" strokeWidth={2.5} />
                      <span className="leading-6">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="ce-modal-title">
          <button type="button" aria-label="Close enquiry" className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="relative flex h-28 items-center justify-center bg-gradient-to-r from-red-800 to-[#C10007]">
              <button type="button" onClick={() => setIsModalOpen(false)} className="absolute right-4 top-4 rounded-full bg-white/20 px-3 py-2 text-white" aria-label="Close">Close</button>
              <div className="text-center text-white">
                <h3 id="ce-modal-title" className="text-2xl font-bold">CE Marking Enquiry</h3>
                <p className="text-sm text-red-100">Tell us about your product</p>
              </div>
            </div>
            <form className="space-y-5 p-7" action="mailto:info@ace-cert.com" method="post" encType="text/plain">
              <label className="block text-sm font-medium text-slate-700">Full Name
                <input name="name" required className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200" />
              </label>
              <label className="block text-sm font-medium text-slate-700">Email Address
                <input name="email" type="email" required className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200" />
              </label>
              <label className="block text-sm font-medium text-slate-700">Product Details
                <textarea name="message" required rows="4" className="mt-1 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200" />
              </label>
              <button type="submit" className="w-full rounded-xl bg-[#C10007] py-3.5 font-bold text-white">Send Enquiry</button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
