import { Metadata } from 'next'
import { siteConfig } from '@/config/site-config'
import GiftCardsClient from './GiftCardsClient'

export const metadata: Metadata = {
  title: siteConfig.pageSeo.giftCards.title,
  description: siteConfig.pageSeo.giftCards.description,
  openGraph: {
    title: siteConfig.pageSeo.giftCards.title,
    description: siteConfig.pageSeo.giftCards.description,
    images: [{ url: siteConfig.pageSeo.giftCards.ogImage, width: 1200, height: 630 }],
  },
}

export default function GiftCardsPage() {
  return <GiftCardsClient />
}
