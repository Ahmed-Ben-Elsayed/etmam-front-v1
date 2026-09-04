import { getLegalSerevicesData } from "../../../../services/legalservices";

const locales = ["ar", "en"];

export default async function sitemap() {
  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const services = await getLegalSerevicesData();

  return locales.flatMap(
    (locale) =>
      services?.data?.services?.map((service) => ({
        url: `${SITE_URL}/${locale}/legal-services/${service.slug}`,
        lastModified: service.updatedAt,
      })) || []
  );
}