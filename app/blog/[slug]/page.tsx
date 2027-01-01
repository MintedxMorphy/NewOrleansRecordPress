import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MarketingTheme } from "@/components/hoxton/marketing-theme"
import { Header } from "@/components/hoxton/header"
import { Footer } from "@/components/hoxton/footer"
import { JsonLd } from "@/components/blog/json-ld"
import { NewOrleansRecordPressArticle } from "@/components/blog/new-orleans-record-press-article"
import { FinebiltPressArticle } from "@/components/blog/finebilt-press-article"
import { VinylPressingTurnaroundArticle } from "@/components/blog/vinyl-pressing-turnaround-article"
import { VinylTestPressingArticle } from "@/components/blog/vinyl-test-pressing-article"
import { HowManyRecordsToPressArticle } from "@/components/blog/how-many-records-to-press-article"
import { WhatIsALacquerArticle } from "@/components/blog/what-is-a-lacquer-article"
import { OneEightyGramVinylArticle } from "@/components/blog/180-gram-vinyl-article"
import { VinylPreOrdersArticle } from "@/components/blog/vinyl-pre-orders-article"
import { SplatterMarbleSmokeVinylArticle } from "@/components/blog/splatter-marble-smoke-vinyl-article"
import { ThirtyThreeOrFortyFiveRpmArticle } from "@/components/blog/33-or-45-rpm-article"
import { SevenInchVsTwelveInchArticle } from "@/components/blog/7-inch-vs-12-inch-article"
import { SingleOrDoubleLpArticle } from "@/components/blog/single-or-double-lp-article"
import { GatefoldOrSingleJacketArticle } from "@/components/blog/gatefold-or-single-jacket-article"
import { EcoMixVinylArticle } from "@/components/blog/eco-mix-vinyl-article"
import {
  SITE_URL,
  absoluteUrl,
  getBlogPost,
  getBlogPosts,
  postUrl,
  type BlogPost,
} from "@/lib/blog"

type PageProps = {
  params: Promise<{ slug: string }>
}

export const dynamic = "force-dynamic"
export const dynamicParams = true

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}

  const url = postUrl(post)
  const hero = post.heroImage
  const imageUrl = hero ? absoluteUrl(hero.src) : undefined
  const title = `${post.seoTitle ?? post.title} | New Orleans Record Press`

  return {
    title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: "New Orleans Record Press",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      ...(hero && imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                width: hero.width,
                height: hero.height,
                alt: hero.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: hero ? "summary_large_image" : "summary",
      title: post.title,
      description: post.description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  }
}

function articleJsonLd(post: BlogPost) {
  const url = postUrl(post)
  const imageUrl = post.heroImage ? absoluteUrl(post.heroImage.src) : undefined

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        ...(imageUrl ? { image: imageUrl } : {}),
        datePublished: post.datePublished,
        dateModified: post.dateModified,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": url,
        },
        url,
        author: {
          "@type": "Organization",
          name: "New Orleans Record Press",
          url: SITE_URL,
        },
        publisher: {
          "@type": "Organization",
          name: "New Orleans Record Press",
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: absoluteUrl("/images/norp-logo-white-transparent.png"),
          },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  }
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  return (
    <MarketingTheme>
      <JsonLd data={articleJsonLd(post)} />
      <Header />
      <main className="bg-white pt-40 pb-24">
        {slug === "finebilt-press" ? (
          <FinebiltPressArticle post={post} />
        ) : slug === "new-orleans-record-press" ? (
          <NewOrleansRecordPressArticle post={post} />
        ) : slug === "vinyl-pressing-turnaround" ? (
          <VinylPressingTurnaroundArticle post={post} />
        ) : slug === "vinyl-test-pressing" ? (
          <VinylTestPressingArticle post={post} />
        ) : slug === "how-many-records-to-press" ? (
          <HowManyRecordsToPressArticle post={post} />
        ) : slug === "what-is-a-lacquer" ? (
          <WhatIsALacquerArticle post={post} />
        ) : slug === "180-gram-vinyl" ? (
          <OneEightyGramVinylArticle post={post} />
        ) : slug === "vinyl-pre-orders" ? (
          <VinylPreOrdersArticle post={post} />
        ) : slug === "splatter-marble-smoke-vinyl" ? (
          <SplatterMarbleSmokeVinylArticle post={post} />
        ) : slug === "33-or-45-rpm" ? (
          <ThirtyThreeOrFortyFiveRpmArticle post={post} />
        ) : slug === "7-inch-vs-12-inch" ? (
          <SevenInchVsTwelveInchArticle post={post} />
        ) : slug === "single-or-double-lp" ? (
          <SingleOrDoubleLpArticle post={post} />
        ) : slug === "gatefold-or-single-jacket" ? (
          <GatefoldOrSingleJacketArticle post={post} />
        ) : slug === "eco-mix-vinyl" ? (
          <EcoMixVinylArticle post={post} />
        ) : null}
      </main>
      <Footer />
    </MarketingTheme>
  )
}
