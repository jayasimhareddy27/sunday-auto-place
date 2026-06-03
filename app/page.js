import React from 'react';
import Link from 'next/link';
import { shopConfig } from './shopConfig';

// High-Performance SEO Crawl Metadata
export const metadata = {
  title: `${shopConfig.companyName} | Sunday Auto Repair & Diagnostics in Aurora, IL`,
  description: `Affordable mechanic services on Sundays. Serving ${shopConfig.locationTag}. Specialized vehicle diagnostics, brake repair, and routine maintenance without weekday overhead.`,
  keywords: "Sunday mechanic Aurora, auto repair Naperville, car diagnostics Oswego, brake repair Plainfield, Sunday oil change Batavia IL, affordable auto repair Montgomery, mobile mechanic, car rehab",
  openGraph: {
    title: `Sunday Auto Repair | ${shopConfig.companyName}`,
    description: `Save on dealership overhead by booking your vehicle maintenance exclusively on Sundays in Aurora and surrounding areas.`,
    type: 'website',
  }
};

export default function Home() {
  // JSON-LD Local Business Structured Schema Data for Search Engine Crawlers
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": shopConfig.companyName,
    "description": "Certified automotive mechanics providing professional car repair, diagnostics, and system treatments exclusively on Sundays.",
    "telephone": shopConfig.phones.mainDesk.number,
    "email": shopConfig.email,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Aurora",
      "addressRegion": "IL",
      "addressCountry": "US"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "07:00",
      "closes": "19:00"
    },
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Aurora" },
      { "@type": "AdministrativeArea", "name": "Naperville" },
      { "@type": "AdministrativeArea", "name": "Oswego" },
      { "@type": "AdministrativeArea", "name": "Montgomery" },
      { "@type": "AdministrativeArea", "name": "Plainfield" },
      { "@type": "AdministrativeArea", "name": "Batavia" }
    ]
  };

  return (
    <div className="space-y-10">
      
      {/* Search Engine Crawler Injection Hook */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      
      {/* Primary Semantic Schema Wrapper */}
      <article className="grid grid-cols-1 md:grid-cols-5 gap-6 items-stretch pt-2">
        
        {/* Left Side Main SEO Text Content (Occupies 3 columns) */}
        <div className="md:col-span-3 pr-0 md:pr-4 flex flex-col justify-center space-y-4 border-b md:border-b-0 md:border-r-2 border-stone-300 pb-6 md:pb-0">
          <header className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-100 text-blue-800 px-2 py-0.5 rounded inline-block">
              Affordable Local Mechanics
            </span>
            {/* H1: Primary search ranking target */}
            <h1 className="text-5xl font-black uppercase tracking-tighter text-stone-950 italic">
              Sunday Auto Repair & Diagnostics in Aurora, IL
            </h1>
          </header>
          
          <section className="text-stone-800 font-sans leading-relaxed space-y-3">
            <p>
              Looking for a reliable Sunday mechanic? Our team of certified automotive technicians works corporate dealership jobs Monday through Saturday. On Sundays, we unite at <span className="font-bold text-stone-950">{shopConfig.companyName}</span> to deliver dealer-level care directly to independent vehicle owners. 
            </p>
            <p>
              By streamlining operations exclusively into a single weekend block, we completely eliminate the massive overhead costs of traditional weekday service centers. We pass 100% of those operational savings down to you, providing identical professional mechanical talent, state-of-the-art vehicle troubleshooting, and premium component matching for a fraction of the price.
            </p>
          </section>
          
          {/* Geotargeted Search Anchor */}
          <div className="bg-sky-100/60 border-2 border-sky-200 p-4 font-sans font-bold text-stone-900 rounded-sm text-xs">
            <p className="font-mono text-[11px] font-black uppercase text-sky-900 mb-1">📍 Regional Service Footprint</p>
            <p>
              Technician time slots are limited. If you are driving your vehicle from <span className="underline decoration-sky-400 font-semibold">{shopConfig.locationTag}</span>.
            </p>
          </div>
        </div>

        {/* Right Side Call-to-Action Stack (Occupies 2 columns) */}
        <div className="md:col-span-2 flex flex-col justify-between gap-4">
          
          <div className="border-2 border-stone-950 p-4 flex flex-col justify-center bg-stone-50 rounded-sm shadow-[4px_4px_0px_0px_rgba(59,130,246,1)]">
            <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest block mb-1">[ 01 / MOBILE HOTLINE ]</span>
            <a href={shopConfig.phones.mainDesk.link} className="text-xl font-black text-blue-600 hover:underline">
              {shopConfig.phones.mainDesk.number}
            </a>
            <p className="text-xs text-stone-600 mt-2 font-sans">
              Speak directly with an on-duty technician to check same-day bay availability or obtain a baseline service quote.
            </p>
          </div>

          <div className="border-2 border-stone-950 p-4 flex flex-col justify-center bg-stone-200/50 rounded-sm shadow-[4px_4px_0px_0px_rgba(28,25,23,1)]">
            <span className="text-[10px] font-black text-stone-500 uppercase tracking-widest block mb-1">[ 02 / DIGITAL INTAKE ]</span>
            <Link href="/appointment" className="font-black text-stone-950 uppercase tracking-tight underline hover:text-blue-600">
              Book System Treatment →
            </Link>
            <p className="text-xs text-stone-600 mt-2 font-sans">
              Log your car symptoms directly into our cloud database to secure your Sunday vehicle rehabilitation queue placement.
            </p>
          </div>

        </div>

      </article>

      <hr className="border-t-2 border-stone-300 my-2" />

      {/* Secondary SEO Keyword Section: Service Categories */}
      <section className="space-y-4">
        <h2 className="text-7xl font-black uppercase tracking-tight text-stone-950">
          WHY US?
        </h2>
        <p className="text-stone-700 font-sans max-w-2xl text-xs sm:text-sm">
          {shopConfig.mission}
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-bold text-stone-800">
          <div className="bg-stone-50 border border-stone-200 p-2.5 rounded-sm">
            <h3 className="font-black uppercase mb-1 text-stone-950">⚙️ Maintenance Flushes</h3>
            <p className="font-normal font-sans text-stone-600 text-[11px]">Precision oil changes, fluid treatments, and interval filters.</p>
          </div>
          <div className="bg-stone-50 border border-stone-200 p-2.5 rounded-sm">
            <h3 className="font-black uppercase mb-1 text-stone-950">⚙️ Brake & Chassis Care</h3>
            <p className="font-normal font-sans text-stone-600 text-[11px]">Strict pad testing, caliper corrections, and suspension tracking.</p>
          </div>
          <div className="bg-stone-50 border border-stone-200 p-2.5 rounded-sm">
            <h3 className="font-black uppercase mb-1 text-stone-950">⚙️ System Computer Scans</h3>
            <p className="font-normal font-sans text-stone-600 text-[11px]">Check engine diagnostics, physical wiring faults, and error clearings.</p>
          </div>
        </div>
      </section>

      {/* Footer Schema Directory */}
      <footer className="text-xs text-stone-500 font-bold space-y-2 bg-stone-50 p-4 rounded-sm border border-stone-300">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <span className="text-stone-400 block uppercase text-[9px]">Data Monitoring Node</span>
            <p className="text-blue-600 break-all">{shopConfig.email}</p>
          </div>
          <div>
            <span className="text-stone-400 block uppercase text-[9px]">Operating Hours</span>
            <p className="text-stone-900">{shopConfig.hours}</p>
          </div>
          <div>
            <span className="text-stone-400 block uppercase text-[9px]">Geographic Districts Monitored</span>
            <p className="text-stone-900 leading-tight text-[11px] font-sans font-medium">{shopConfig.locationTag}</p>
          </div>
        </div>
      </footer>

    </div>
  );
}