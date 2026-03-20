import type { Metadata } from "next";
import { siteConfig } from "@/config/site-config";
import TransformationsClient from "./TransformationsClient";

export const metadata: Metadata = {
  title: siteConfig.pageSeo.transformations.title,
  description: siteConfig.pageSeo.transformations.description,
  openGraph: {
    title: siteConfig.pageSeo.transformations.title,
    description: siteConfig.pageSeo.transformations.description,
    images: [{ url: siteConfig.pageSeo.transformations.ogImage, width: 1200, height: 630 }],
  },
};

export default function TransformationsPage() {
  return <TransformationsClient />;
}
