import React from "react";
import Link from "next/link";
import { shopConfig } from "./shopConfig";
import "./globals.css"; 

export const metadata = {
  title: `${shopConfig.companyName}`,
  description: `Auto Repair in ${shopConfig.locationTag}`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* Changed bg-slate-50 to bg-stone-100 for a dimmer, softer, glare-free background */}
      <body className="min-h-screen bg-stone-100 text-stone-900 font-mono max-w-6xl mx-auto px-6 py-6 antialiased selection:bg-blue-600 selection:text-white">
        
        {/* ______________________________________________________________ */}
        {/* logo                                                                                                    call   book appointment */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-6 gap-4 border-b-2 border-stone-300 bg-stone-50 px-4 rounded-t-md">
          <Link href="/" className="text-2xl font-black uppercase tracking-tighter text-stone-950 hover:text-blue-600 transition-colors flex items-center gap-2">
            <span className="text-blue-600">⚙️</span>
            <span>{shopConfig.companyName}</span>
          </Link>
          
          <div className="flex flex-wrap items-center gap-6 text-sm font-bold">
            <a 
              href={shopConfig.phones.mainDesk.link} 
              className="text-blue-700 hover:text-blue-800 hover:bg-blue-100 transition-colors bg-blue-50 px-4 py-2 border-2 border-blue-200 rounded-md shadow-sm"
            >
              📞 Call Desk: {shopConfig.phones.mainDesk.number}
            </a>
            <Link 
              href="/appointment" 
              className="border-2 border-stone-950 px-5 py-2 bg-stone-950 text-white hover:bg-stone-50 hover:text-stone-950 hover:border-blue-600 active:translate-y-0.5 transition-all rounded-md shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] hover:shadow-none"
            >
              Book Appointment
            </Link>
          </div>
        </header>

        {/* _  _   _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ __ _ _ _ _ _  _ | */}
        <hr className="border-t-2 border-stone-300 my-1 opacity-0" />

        {/* Main Content Injection Area */}
        <main className="py-4">
          {children}
        </main>

      </body>
    </html>
  );
}