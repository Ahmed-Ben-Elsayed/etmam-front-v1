import { getoffersData } from "../../../../services/offers";

const locales = ["ar", "en"];

export default async function sitemap() {
  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const offers = await getoffersData();
  const items = (offers?.data?.offers || []).filter((offer) => offer?.slug);

  return locales.flatMap((locale) =>
    items.map((offer) => ({
      url: `${SITE_URL}/${locale}/offers/${offer.slug}`,
      lastModified: offer.updatedAt,
    }))
  );
}
