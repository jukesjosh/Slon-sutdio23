import { Metadata } from 'next'
import { siteConfig } from '@/config/site-config'
import TeamPageClient from './TeamPageClient'

export const metadata: Metadata = {
  title: siteConfig.pageSeo.team.title,
  description: siteConfig.pageSeo.team.description,
  openGraph: {
    title: siteConfig.pageSeo.team.title,
    description: siteConfig.pageSeo.team.description,
    images: [{ url: siteConfig.pageSeo.team.ogImage, width: 1200, height: 630 }],
  },
}

export default function TeamPage() {
  return <TeamPageClient />
}
