import React from "react";

import { Header } from "../../../../components/layout/Offers/Header";
import { Offers } from "../../../../components/layout/Offers/Offers";
import { Request } from "../../../../components/layout/Packges/Request";
import { SeoExtras } from "../../../../components/seo/SeoExtras";

import { getoffersData } from "../../../../services/offers";
import { getLegalSerevicesData } from "../../../../services/legalservices";
import { getConsultingServicesData } from "../../../../services/consultingservices";
import { getSeoData } from "../../../../services/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const Seo = await getSeoData("offers");
  const seo = Seo?.data;

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const currentUrl =
    `${SITE_URL}/${locale}/offers`;

  const defaultImage =
    `${SITE_URL}/logo.png`;

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),

      title:
        locale === "ar"
          ? "العروض"
          : "Offers",

      description:
        locale === "ar"
          ? "عروض إتمام القانونية والاستشارية"
          : "Etmam Legal & Consulting Offers",

      alternates: {
        canonical: currentUrl,

        languages: {
          ar: `${SITE_URL}/ar/offers`,
          en: `${SITE_URL}/en/offers`,
          "x-default": `${SITE_URL}/ar/offers`,
        },
      },

      openGraph: {
        title:
          locale === "ar"
            ? "العروض"
            : "Offers",

        description:
          locale === "ar"
            ? "عروض إتمام القانونية والاستشارية"
            : "Etmam Legal & Consulting Offers",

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
            ? "العروض"
            : "Offers",

        description:
          locale === "ar"
            ? "عروض إتمام القانونية والاستشارية"
            : "Etmam Legal & Consulting Offers",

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
        ar: `${SITE_URL}/ar/offers`,
        en: `${SITE_URL}/en/offers`,
        "x-default": `${SITE_URL}/ar/offers`,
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
  const offersData = await getoffersData();

  const legalServicesData =
    await getLegalSerevicesData();

  const consultingServicesData =
    await getConsultingServicesData();

  const servicesData = {
    legal: legalServicesData?.data,
    consulting: consultingServicesData?.data,
  };

  return (
    <>
      <SeoExtras identifier="offers" />

      <Header
        headerData={offersData?.data?.header}
      />

      <Offers
        offersData={offersData?.data?.offers}
      />

      <Request
        servicesData={servicesData}
      />
    </>
  );
};

export default Page;
