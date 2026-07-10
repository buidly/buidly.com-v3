import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/CTA";
import { CASE_STUDIES, getCaseStudy } from "@/content/work";
import { CaseHero, CaseStory, CaseQuoteBand, NextProject } from "@/components/work/CasePageSections";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — ${cs.client} case study | Buidly`,
    description: cs.summary,
    alternates: { canonical: `https://buidly.com/work/${cs.slug}` },
    openGraph: {
      title: `${cs.title} — ${cs.client} case study`,
      description: cs.summary,
      url: `https://buidly.com/work/${cs.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${cs.title} — ${cs.client} case study`,
      description: cs.summary,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();
  const next = getCaseStudy(cs.next)!;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${cs.title} — ${cs.client} case study`,
    description: cs.summary,
    author: { "@type": "Organization", name: "Buidly", url: "https://buidly.com" },
    publisher: { "@type": "Organization", name: "Buidly", url: "https://buidly.com" },
    mainEntityOfPage: `https://buidly.com/work/${cs.slug}`,
    image: `https://buidly.com/work/${cs.slug}/opengraph-image`,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Work", item: "https://buidly.com/work" },
      { "@type": "ListItem", position: 2, name: cs.title, item: `https://buidly.com/work/${cs.slug}` },
    ],
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <Navbar />
      <main id="main">
        <CaseHero cs={cs} />
        <CaseStory cs={cs} />
        <CaseQuoteBand cs={cs} />
        <NextProject next={next} />
      </main>
      <Footer />
    </>
  );
}
