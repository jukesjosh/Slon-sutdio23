import { Metadata } from "next";
import { siteConfig } from "@/config/site-config";
import About from "@/components/sections/About";
import Testimonials from "@/components/shared/Testimonials";
import CTA from "@/components/shared/CTA";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: siteConfig.pageSeo.about.title,
  description: siteConfig.pageSeo.about.description,
  openGraph: {
    title: siteConfig.pageSeo.about.title,
    description: siteConfig.pageSeo.about.description,
    images: [{ url: siteConfig.pageSeo.about.ogImage, width: 1200, height: 630 }],
  },
};

const values = [
  {
    icon: "💡",
    title: "Innovation",
    description:
      "We continuously evolve our techniques by attending global masterclasses and integrating the latest advancements in hair science.",
  },
  {
    icon: "🤝",
    title: "Integrity",
    description:
      "Honest consultations, transparent pricing, and results that match what we promise — always.",
  },
  {
    icon: "🌱",
    title: "Sustainability",
    description:
      "We partner with eco-conscious brands and use practices that minimize our environmental footprint.",
  },
  {
    icon: "🎨",
    title: "Artistry",
    description:
      "Hair is our canvas. We approach every client with the creative vision of an artist and the skill of a craftsperson.",
  },
];

const team = [
  {
    name: "Aria Laurent",
    role: "Founder & Master Colorist",
    specialty: "Balayage & Color Correction",
    avatar: "AL",
    bio: "Trained in Paris and New York, Aria founded Salon Niche with a vision to bring global artistry to Beverly Hills.",
  },
  {
    name: "James Volta",
    role: "Senior Stylist",
    specialty: "Precision Cuts & Texture",
    avatar: "JV",
    bio: "With 8 years at top-tier salons, James is renowned for his structural cuts that flatter every face shape.",
  },
  {
    name: "Mia Santos",
    role: "Color Specialist",
    specialty: "Vivid Color & Highlights",
    avatar: "MS",
    bio: "Mia's bold, dimensional color work has earned her a loyal following among Beverly Hills' creative community.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#1A1018]" />
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute -top-20 left-1/3 w-80 h-80 orb-violet opacity-20 pointer-events-none" />
        <div className="gradient-divider absolute bottom-0 left-0 right-0" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold text-[#8E4585] uppercase tracking-widest mb-4">
            Our Story
          </span>
          <h1
            className="text-5xl sm:text-6xl font-extrabold gradient-text mb-6"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            About Salon Niche
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto leading-relaxed">
            A decade of artistry, innovation, and transforming the way Beverly Hills
            experiences beauty.
          </p>
        </div>
      </section>

      {/* About section */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <About />
        </div>
      </section>

      {/* Mission & Values */}
      <section className="relative py-24 bg-[#1A1018]">
        <div className="absolute inset-0 dot-pattern opacity-25 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What Drives Us"
            headline="Our Core Values"
            subtext="The principles that guide every service, every interaction, and every transformation."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-6 border border-white/8 hover:border-[#8E4585]/30 hover:shadow-[0_0_30px_rgba(142,69,133,0.08)] transition-all duration-300 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3
                  className="text-white font-semibold mb-2 text-sm"
                  style={{ fontFamily: "var(--font-sora)" }}
                >
                  {value.title}
                </h3>
                <p className="text-white/50 text-xs leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The Experts"
            headline="Meet Our Team"
            subtext="World-class stylists dedicated to transforming your vision into reality."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-8 border border-white/8 hover:border-[#B76E79]/20 transition-all duration-300 text-center group"
              >
                {/* Avatar */}
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#B76E79] to-[#8E4585] flex items-center justify-center text-xl font-bold text-white group-hover:shadow-[0_0_30px_rgba(183,110,121,0.4)] transition-shadow duration-300">
                    {member.avatar}
                  </div>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#B76E79] to-[#8E4585] blur-md opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                </div>

                <h3
                  className="text-white font-bold mb-1"
                  style={{ fontFamily: "var(--font-sora)" }}
                >
                  {member.name}
                </h3>
                <p className="text-[#B76E79] text-xs font-semibold mb-1 uppercase tracking-wider">
                  {member.role}
                </p>
                <p className="text-white/30 text-xs mb-4">{member.specialty}</p>
                <p className="text-white/50 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 bg-[#1A1018]">
        <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="From Our Clients"
            headline="Voices of Trust"
            subtext="The greatest reward is seeing our clients leave feeling transformed."
          />
          <Testimonials />
        </div>
      </section>

      <CTA
        headline="Experience the Difference"
        subtext="Book your first visit and discover why Salon Niche is Beverly Hills' most sought-after salon."
      />
    </>
  );
}
