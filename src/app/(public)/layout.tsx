import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { LocalBusinessJsonLd, WebsiteJsonLd } from "@/components/shared/JsonLd";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LocalBusinessJsonLd />
      <WebsiteJsonLd />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[#B76E79] focus:text-[#FFF8F0] focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold focus:outline-none"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
