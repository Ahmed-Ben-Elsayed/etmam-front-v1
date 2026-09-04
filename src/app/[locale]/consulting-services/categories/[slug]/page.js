import React from "react";

import { Advertment } from "../../../../../../components/layout/home/Advertment";
import { Header } from "../../../../../../components/layout/consultingServices/Header";
import { Services } from "../../../../../../components/layout/consultingServices/ConsultingServices";
import { SeoExtras } from "../../../../../../components/seo/SeoExtras";

import {
  getConsultingCategoryDataBySlug,
  getConsultingServicesData,
} from "../../../../../../services/consultingservices";
import { getadvertsData } from "../../../../../../services/advert";

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const categoryData = await getConsultingCategoryDataBySlug(slug);
  const category = categoryData?.data;
  const seo = category?.seo;

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";
  const currentUrl = `${SITE_URL}/${locale}/consulting-services/categories/${slug}`;
  const fallbackTitle = locale === "ar" ? category?.titleAr : category?.titleEn;
  const fallbackDescription = locale === "ar" ? category?.descAr : category?.descEn;
  const title = seo
    ? locale === "ar"
      ? seo.titleAr || fallbackTitle
      : seo.titleEn || fallbackTitle
    : fallbackTitle;
  const description = seo
    ? locale === "ar"
      ? seo.descriptionAr || fallbackDescription
      : seo.descriptionEn || fallbackDescription
    : fallbackDescription;
  const ogImage = seo?.ogImage || category?.icon || "/images/image%204.png";
  const imageUrl = ogImage?.startsWith("http")
    ? ogImage
    : `${SITE_URL}${ogImage}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: title || (locale === "ar" ? "الخدمات الاستشارية" : "Consulting Services"),
    description,
    keywords:
      locale === "ar"
        ? seo?.keywordsAr
            ?.split(",")
            .map((keyword) => keyword.trim())
        : seo?.keywordsEn
            ?.split(",")
            .map((keyword) => keyword.trim()),
    alternates: {
      canonical: seo?.canonicalUrl || currentUrl,
      languages: {
        ar: `${SITE_URL}/ar/consulting-services/categories/${slug}`,
        en: `${SITE_URL}/en/consulting-services/categories/${slug}`,
      },
    },
    robots: seo
      ? {
          index: seo.indexable,
          follow: seo.indexable,
        }
      : undefined,
    openGraph: {
      title,
      description,
      url: currentUrl,
      siteName: "Etmam",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

const Page = async ({ params }) => {
  const { locale, slug } = await params;
  const [consultingServicesData, categoryData, advertsData] = await Promise.all([
    getConsultingServicesData(),
    getConsultingCategoryDataBySlug(slug),
    getadvertsData(),
  ]);

  const resolvedCategory = categoryData?.data
    || consultingServicesData?.data?.services?.find((service) => service.slug === slug)
    || null;

  const headingTitle = resolvedCategory
    ? locale === "ar"
      ? resolvedCategory.titleAr
      : resolvedCategory.titleEn
    : slug.replace(/-/g, " ");

  const headingDescription = resolvedCategory
    ? locale === "ar"
      ? resolvedCategory.descAr
      : resolvedCategory.descEn
    : undefined;

  return (
    <>
      <SeoExtras seo={resolvedCategory?.seo} />

      <Header headerData={consultingServicesData?.data?.header} />

      <Services
        servicesData={resolvedCategory?.services || []}
        headingTitle={headingTitle}
        headingDescription={headingDescription}
      />

      <Advertment advertsData={advertsData?.data} />
    </>
  );
};

export default Page;
