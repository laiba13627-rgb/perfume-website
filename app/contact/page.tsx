import Link from "next/link";
import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#e8f4f8] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-[10%] w-3 h-3 rounded-full bg-white/60" />
        <div className="absolute top-40 right-[15%] w-2 h-2 rounded-full bg-white/50" />
        <div className="absolute bottom-32 left-[20%] w-4 h-4 rounded-full bg-white/40" />
        <div className="absolute top-1/3 right-[10%] text-white/50 text-2xl">+</div>
        <div className="absolute bottom-48 right-[25%] text-white/50 text-xl">+</div>
        <div className="absolute top-56 left-[30%] w-2 h-2 rounded-full bg-white/50" />
        <div className="absolute bottom-20 right-[12%] w-3 h-3 rounded-full bg-white/40" />
      </div>

      <section className="relative max-w-4xl mx-auto px-4 py-16 md:py-24">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Top bar with close button */}
          <div className="bg-[#1e3a5f] px-6 py-3 flex justify-end">
            <Link
              href="/"
              className="text-white hover:opacity-80 transition-opacity p-1 inline-block"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 min-h-[420px]">
            {/* Left: Contact form */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <h1 className="font-brand text-3xl md:text-4xl text-[#1e3a5f] mb-8">Contact us</h1>
              <ContactForm />
            </div>

            {/* Right: Illustration / decorative area */}
            <div className="bg-[#f8fafc] flex items-center justify-center p-8 md:p-12">
              <div className="relative w-full max-w-xs aspect-square flex items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-32 h-32 text-[#0d9488]/20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <div className="absolute top-1/4 left-1/4 text-[#f59e0b]/40">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <div className="absolute bottom-1/4 right-1/4 text-[#0d9488]/30">
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6l-2 2V4h16v10z" />
                  </svg>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#0d9488]/25">
                  <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-2 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
