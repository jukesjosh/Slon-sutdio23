import { Metadata } from "next";
import { siteConfig } from "@/config/site-config";
import Contact from "@/components/sections/Contact";
import FAQ from "@/components/sections/FAQ";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: siteConfig.pageSeo.contact.title,
  description: siteConfig.pageSeo.contact.description,
  openGraph: {
    title: siteConfig.pageSeo.contact.title,
    description: siteConfig.pageSeo.contact.description,
    images: [{ url: siteConfig.pageSeo.contact.ogImage, width: 1200, height: 630 }],
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[#1A1018]" />
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute -top-10 right-1/4 w-80 h-80 orb-cyan opacity-15 pointer-events-none" />
        <div className="gradient-divider absolute bottom-0 left-0 right-0" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold text-[#C4A0A8] uppercase tracking-widest mb-4">
            Let&apos;s Connect
          </span>
          <h1
            className="text-5xl sm:text-6xl font-extrabold gradient-text mb-6"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            Book an Appointment
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto leading-relaxed">
            Ready to transform your look? Reach out and one of our stylists
            will get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Contact />
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-24 bg-[#1A1018]">
        <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Questions?"
            headline="Before You Visit"
            subtext="Common questions answered so you know exactly what to expect."
          />
          <FAQ />
        </div>
      </section>
    </>
  );
}
