import type { Metadata } from "next";
import ServiceLanding from "@/components/services/ServiceLanding";
import { apps as service } from "@/content/services/apps";

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: `https://buidly.com/${service.slug}` },
  openGraph: {
    title: service.metaTitle,
    description: service.metaDescription,
    url: `https://buidly.com/${service.slug}`,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: service.metaTitle,
    description: service.metaDescription,
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  description: service.metaDescription,
  provider: { "@type": "Organization", name: "Buidly", url: "https://buidly.com" },
  url: `https://buidly.com/${service.slug}`,
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceLanding service={service} />
    </>
  );
}
