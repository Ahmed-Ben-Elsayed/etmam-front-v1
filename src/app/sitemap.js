export default function sitemap() {
  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  return [
    {
      url: `${SITE_URL}/sitemaps/static/sitemap.xml`,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/sitemaps/blogs/sitemap.xml`,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/sitemaps/legal-services/sitemap.xml`,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/sitemaps/consulting-services/sitemap.xml`,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/sitemaps/offers/sitemap.xml`,
      lastModified: new Date(),
    },
  ];
}
