import React from "react";

import { Advertment } from "../../../../components/layout/home/Advertment";
import { Header } from "../../../../components/layout/legalServices/Header";
import { Services } from "../../../../components/layout/legalServices/LegalServices";
import { SeoExtras } from "../../../../components/seo/SeoExtras";

import { getLegalSerevicesData } from "../../../../services/legalservices";
import { getadvertsData } from "../../../../services/advert";
import { getSeoData } from "../../../../services/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const Seo = await getSeoData("legal-services");
  const seo = Seo?.data;

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const currentUrl =
    `${SITE_URL}/${locale}/legal-services`;

  const defaultImage =
    `${SITE_URL}/logo.png`;

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),

      title:
        locale === "ar"
          ? "الإقامة المميزة"
          : "Premium Residency",

      description:
        locale === "ar"
          ? "خدمات الإقامة المميزة المقدمة من إتمام"
          : "Etmam Premium Residency Services",

      alternates: {
        canonical: currentUrl,

        languages: {
          ar: `${SITE_URL}/ar/legal-services`,
          en: `${SITE_URL}/en/legal-services`,
          "x-default":
            `${SITE_URL}/ar/legal-services`,
        },
      },

      openGraph: {
        title:
          locale === "ar"
            ? "الإقامة المميزة"
            : "Premium Residency",

        description:
          locale === "ar"
            ? "خدمات الإقامة المميزة المقدمة من إتمام"
            : "Etmam Premium Residency Services",

        url: currentUrl,

        siteName: "Etmam",

        locale:
          locale === "ar"
            ? "ar_SA"
            : "en_US",

        type: "website",

        images: [
          {
            url: defaultImage,
            width: 1200,
            height: 630,
          },
        ],
      },

      twitter: {
        card: "summary_large_image",

        title:
          locale === "ar"
            ? "الإقامة المميزة"
            : "Premium Residency",

        description:
          locale === "ar"
            ? "خدمات الإقامة المميزة المقدمة من إتمام"
            : "Etmam Premium Residency Services",

        images: [defaultImage],
      },
    };
  }

  const imageUrl = seo?.ogImage
    ? seo.ogImage.startsWith("http")
      ? seo.ogImage
      : `${SITE_URL}${seo.ogImage}`
    : defaultImage;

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
        ar: `${SITE_URL}/ar/legal-services`,
        en: `${SITE_URL}/en/legal-services`,
        "x-default":
          `${SITE_URL}/ar/legal-services`,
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

      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt:
            locale === "ar"
              ? seo.titleAr
              : seo.titleEn,
        },
      ],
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

      images: [imageUrl],
    },
  };
}
const Page = async () => {
  const legalServicesData =
    await getLegalSerevicesData();

  const advertsData =
    await getadvertsData();

  return (
    <>
      <SeoExtras identifier="legal-services" />

      <Header
        headerData={
          legalServicesData?.data?.header
        }
      />

      <Services
        servicesData={
          legalServicesData?.data?.services
        }
      />

      <Advertment
        advertsData={advertsData?.data}
      />
    </>
  );
};

export default Page;
