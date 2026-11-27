import { initialCities } from "@/data/cities";
import CityPageClient from "./CityPageClient";

// Generate Static Params for SEO Prerendering
export async function generateStaticParams() {
  return initialCities.map((city) => ({
    city: city.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { city: citySlug } = await params;
  let city = null;

  try {
    // Attempt to fetch live dynamic city SEO metadata from backend API
    const res = await fetch(`http://localhost:5000/api/cities/${citySlug}`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const data = await res.json();
      city = data.data || data;
    }
  } catch (e) {
    // Fallback if backend offline during build
  }

  if (!city) {
    city = initialCities.find((c) => c.slug === citySlug) || {
      name: citySlug ? citySlug.charAt(0).toUpperCase() + citySlug.slice(1) : "Delhi NCR",
    };
  }

  const seo = city.seo || {};

  const title =
    seo.metaTitle ||
    `Corporate Gifting & Welcome Kits in ${city.name} | REVORG`;

  const description =
    seo.metaDescription ||
    city.tagline ||
    `Leading B2B corporate gifting company in ${city.name}. Custom welcome boxes, executive merchandise, and doorstep pan-city delivery across top corporate hubs.`;

  const keywords =
    seo.focusKeywords && seo.focusKeywords.length > 0
      ? seo.focusKeywords.join(", ")
      : `corporate gifts in ${city.name}, welcome kits ${city.name}, employee gifting ${city.name}, custom swag ${city.name}, REVORG ${city.name}`;

  return {
    title,
    description,
    keywords,
    openGraph: {
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      url: seo.canonicalUrl || `https://revorg.in/corporate-gifting/${citySlug}`,
      siteName: "REVORG Corporate Gifting",
      images: [
        {
          url: seo.ogImage || "https://revorg.in/images/og-preview.jpg",
          width: 1200,
          height: 630,
          alt: `Corporate Gifting in ${city.name}`,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    alternates: {
      canonical: seo.canonicalUrl || `https://revorg.in/corporate-gifting/${citySlug}`,
    },
  };
}

export default async function CityLandingPage({ params }) {
  const { city: citySlug } = await params;
  let liveCity = null;

  try {
    const res = await fetch(`http://localhost:5000/api/cities/${citySlug}`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const data = await res.json();
      liveCity = data.data || data;
    }
  } catch (e) {}

  const initialCity =
    liveCity ||
    initialCities.find((c) => c.slug === citySlug) || {
      name: citySlug ? citySlug.charAt(0).toUpperCase() + citySlug.slice(1) : "Delhi NCR",
      slug: citySlug,
      state: "India",
      hubAreas: ["Central Business District", "IT Parks", "Special Economic Zones"],
      deliveryDays: "24–48 Hours",
      tagline: `Premier corporate gifting & bespoke executive merchandise in ${citySlug}.`,
    };

  const schemaJson = initialCity?.seo?.customSchemaJson;

  return (
    <>
      {schemaJson && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schemaJson }}
        />
      )}
      <CityPageClient citySlug={citySlug} initialCity={initialCity} />
    </>
  );
}
