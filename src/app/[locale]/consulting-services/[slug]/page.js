import React from "react";
import { Header } from "../../../../../components/layout/legalServices/Header";
import { Desc } from "../../../../../components/layout/service/Desc";
import { Requirements } from "../../../../../components/layout/service/Requirements";
import { Steps } from "../../../../../components/layout/service/Steps";
import { Pricing } from "../../../../../components/layout/service/Pricing";
import { Questions } from "../../../../../components/layout/service/Questions";
import { Advertment } from "../../../../../components/layout/home/Advertment";
import { Request } from "../../../../../components/layout/Packges/Request";
import { SeoExtras } from "../../../../../components/seo/SeoExtras";

import {
  getConsultingServicesData,
  getConsultingServicesDataBySlug,
} from "../../../../../services/consultingservices";

import { getLegalSerevicesData } from "../../../../../services/legalservices";
import { getadvertsData } from "../../../../../services/advert";

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;

  const serviceData =
    await getConsultingServicesDataBySlug(slug);

  const seo = serviceData?.data?.seo;

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const currentUrl =
    `${SITE_URL}/${locale}/consulting-services/${slug}`;

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),

      title:
        locale === "ar"
          ? serviceData?.data?.titleAr || "إتمام"
          : serviceData?.data?.titleEn || "Etmam",

      description:
        locale === "ar"
          ? serviceData?.data?.descAr
          : serviceData?.data?.descEn,

      alternates: {
        canonical: currentUrl,

        languages: {
          ar: `${SITE_URL}/ar/consulting-services/${slug}`,
          en: `${SITE_URL}/en/consulting-services/${slug}`,
        },
      },
    };
  }

  const imageUrl = seo?.ogImage?.startsWith("http")
    ? seo.ogImage
    : `${SITE_URL}${seo?.ogImage}`;

  return {
    metadataBase: new URL(SITE_URL),

    title:
      locale === "ar"
        ? seo.titleAr
        : seo.titleEn,

    description:
      locale === "ar"
        ? seo.descriptionAr
        : seo.descriptionEn,

    keywords:
      locale === "ar"
        ? seo.keywordsAr
            ?.split(",")
            .map((k) => k.trim())
        : seo.keywordsEn
            ?.split(",")
            .map((k) => k.trim()),

    alternates: {
      canonical: currentUrl,

      languages: {
        ar: `${SITE_URL}/ar/consulting-services/${slug}`,
        en: `${SITE_URL}/en/consulting-services/${slug}`,
      },
    },

    robots: {
      index: seo.indexable,
      follow: seo.indexable,
    },

    openGraph: {
      title:
        locale === "ar"
          ? seo.titleAr
          : seo.titleEn,

      description:
        locale === "ar"
          ? seo.descriptionAr
          : seo.descriptionEn,

      url: currentUrl,

      siteName: "Etmam",

      locale:
        locale === "ar"
          ? "ar_SA"
          : "en_US",

      type: "website",

      images: imageUrl
        ? [
            {
              url: imageUrl,
              width: 1200,
              height: 630,
              alt:
                locale === "ar"
                  ? seo.titleAr
                  : seo.titleEn,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",

      title:
        locale === "ar"
          ? seo.titleAr
          : seo.titleEn,

      description:
        locale === "ar"
          ? seo.descriptionAr
          : seo.descriptionEn,

      images: imageUrl
        ? [imageUrl]
        : [],
    },
  };
}

const Page = async ({ params }) => {
  const { locale, slug } = await params;

  const consultingServicesData =
    await getConsultingServicesData();

  const consultingServicesDataBySlug =
    await getConsultingServicesDataBySlug(slug);

  const legalServicesData =
    await getLegalSerevicesData();

  const advertsData =
    await getadvertsData();

  const seo =
    consultingServicesDataBySlug?.data?.seo;

  const servicesData = {
    legal: legalServicesData?.data,
    consulting: consultingServicesData?.data,
  };

  return (
    <>
      <SeoExtras seo={seo} />

      <Header
        headerData={
          consultingServicesData?.data?.header
        }
      />

      <Desc
        features={
          consultingServicesDataBySlug?.data?.features
        }
      />

      <Requirements
        Requirements={
          consultingServicesDataBySlug?.data?.conditions
        }
      />

      <Steps />

      <Pricing
        price={
          consultingServicesDataBySlug?.data?.price
        }
        time={
          consultingServicesDataBySlug?.data?.time
        }
      />

      <Questions
        Questions={
          consultingServicesDataBySlug?.data?.Questions
        }
      />

      <Advertment
        advertsData={advertsData?.data}
      />

      <Request
        servicesData={servicesData}
      />
    </>
  );
};

export default Page;
