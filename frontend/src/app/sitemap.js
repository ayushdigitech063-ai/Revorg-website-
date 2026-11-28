import { initialCities } from "@/data/cities";

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://revorg-website.vercel.app";

  // Static marketing routes
  const staticRoutes = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/our-story`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faqs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  // Try fetching dynamic cities from backend API if running, fallback to initialCities
  let cities = initialCities;
  try {
    const apiRes = await fetch("http://localhost:5000/api/cities", {
      next: { revalidate: 3600 },
    }).catch(() => null);

    if (apiRes && apiRes.ok) {
      const data = await apiRes.json();
      if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
        cities = data.data;
      }
    }
  } catch {
    cities = initialCities;
  }

  // Automatic Dynamic City Routes for Google SEO Indexing
  const cityRoutes = cities.map((city) => ({
    url: `${baseUrl}/corporate-gifting/${city.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.9,
  }));

  return [...staticRoutes, ...cityRoutes];
}
