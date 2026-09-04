const locales = ["ar", "en"];

export default function sitemap() {
  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const pages = [
    "",
    "/about",
    "/blog",
    "/contact",
    "/offers",
    "/packages",
    "/legal-services",
    "/consulting-services",
    "/conditions",
  ];

  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${SITE_URL}/${locale}${page}`,
      lastModified: new Date(),
    }))
  );
}