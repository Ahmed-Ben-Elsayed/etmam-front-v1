import { getConsultingServicesData } from "../../../../services/consultingservices";

const locales = ["ar", "en"];

export default async function sitemap() {
  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const consulting = await getConsultingServicesData();

  const items = consulting?.data?.services || [];

  return locales.flatMap((locale) =>
    items.flatMap((item) => {
      const services = Array.isArray(item.services)
        ? item.services
        : [item];

      return services.map((service) => ({
        url: `${SITE_URL}/${locale}/consulting-services/${service.slug}`,
        lastModified:
          service.updatedAt || item.updatedAt,
      }));
    })
  );
}