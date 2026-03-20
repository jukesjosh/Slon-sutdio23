import type { Metadata } from "next";
import { siteConfig } from "@/config/site-config";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: siteConfig.pageSeo.services.title,
  description: siteConfig.pageSeo.services.description,
  openGraph: {
    title: siteConfig.pageSeo.services.title,
    description: siteConfig.pageSeo.services.description,
    images: [{ url: siteConfig.pageSeo.services.ogImage, width: 1200, height: 630 }],
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
