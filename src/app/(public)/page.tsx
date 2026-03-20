import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { siteConfig } from "@/config/site-config";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import { SectionHeader } from "@/components/ui/SectionHeader";

const TeamPreview = dynamic(() => import("@/components/sections/TeamPreview"), {
  loading: () => <div className="h-96 animate-pulse bg-white/5 rounded-2xl mx-4" />,
});

const TransformationsPreview = dynamic(
  () => import("@/components/sections/TransformationsPreview"),
  { loading: () => <div className="h-96 animate-pulse bg-white/5 rounded-2xl mx-4" /> }
);

const About = dynamic(() => import("@/components/sections/About"), {
  loading: () => <div className="h-96 animate-pulse bg-white/5 rounded-2xl mx-4" />,
});

const Testimonials = dynamic(() => import("@/components/shared/Testimonials"), {
  loading: () => <div className="h-96 animate-pulse bg-white/5 rounded-2xl mx-4" />,
});

const Gallery = dynamic(() => import("@/components/shared/Gallery"), {
  loading: () => <div className="h-96 animate-pulse bg-white/5 rounded-2xl mx-4" />,
});

const GiftCardsSection = dynamic(() => import("@/components/sections/GiftCardsSection"), {
  loading: () => <div className="h-96 animate-pulse bg-white/5 rounded-2xl mx-4" />,
});

const CTA = dynamic(() => import("@/components/shared/CTA"), {
  loading: () => <div className="h-48 animate-pulse bg-white/5 rounded-2xl mx-4" />,
});

const FAQ = dynamic(() => import("@/components/sections/FAQ"), {
  loading: () => <div className="h-96 animate-pulse bg-white/5 rounded-2xl mx-4" />,
});

export const metadata: Metadata = {
  title: siteConfig.pageSeo.home.title,
  description: siteConfig.pageSeo.home.description,
  openGraph: {
    title: siteConfig.pageSeo.home.title,
    description: siteConfig.pageSeo.home.description,
    images: [{ url: siteConfig.pageSeo.home.ogImage, width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Services Preview */}
      <section className="relative py-24 bg-[#1A1018]">
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What We Offer"
            headline="Our Signature Services"
            subtext="Expert treatments designed to transform, restore, and elevate your natural beauty."
          />
          <Services limit={3} showCTA={true} />
        </div>
      </section>

      {/* Team Preview */}
      <TeamPreview />

      {/* Transformations Preview */}
      <TransformationsPreview />

      {/* About */}
      <section className="relative py-24 bg-[#1A1018]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <About />
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24">
        <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Client Stories"
            headline="What Our Clients Say"
            subtext="Real experiences from the people who trust us with their most important asset."
          />
          <Testimonials />
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="relative py-24 bg-[#1A1018]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Work"
            headline="Gallery"
            subtext="A curated look at some of our favorite transformations."
          />
          <Gallery limit={6} />
        </div>
      </section>

      {/* Gift Cards */}
      <GiftCardsSection />

      {/* CTA */}
      <CTA
        headline="Ready to Redefine Your Beauty?"
        subtext="Join hundreds of clients who've experienced the future of hair care at Salon Niche."
      />

      {/* FAQ */}
      <section className="relative py-24 bg-[#1A1018]">
        <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Got Questions?"
            headline="Frequently Asked"
            subtext="Everything you need to know before your first visit."
          />
          <FAQ limit={4} />
        </div>
      </section>
    </>
  );
}
