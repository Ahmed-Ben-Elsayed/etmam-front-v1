import React from "react";

import { Plans } from "../../../../components/layout/Packges/Plans";
import { Request } from "../../../../components/layout/Packges/Request";
import { PaymentMethods } from "../../../../components/layout/Packges/PaymentMethods";
import { Header } from "../../../../components/layout/Packges/Header";
import { SeoExtras } from "../../../../components/seo/SeoExtras";

import { getLegalSerevicesData } from "../../../../services/legalservices";
import { getConsultingServicesData } from "../../../../services/consultingservices";
import { getLegalplansData } from "../../../../services/plans";
import { getpartenersData } from "../../../../services/parteners";
import { getSeoData } from "../../../../services/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const Seo = await getSeoData("plans");
  const seo = Seo?.data;

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const currentUrl =
    `${SITE_URL}/${locale}/packages`;

  const defaultImage =
    `${SITE_URL}/icon.png`;

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),

      title:
        locale === "ar"
          ? "الباقات"
          : "Packages",

      description:
        locale === "ar"
          ? "باقات إتمام القانونية والاستشارية"
          : "Etmam Packages",

      alternates: {
        canonical: currentUrl,

        languages: {
          ar: `${SITE_URL}/ar/packages`,
          en: `${SITE_URL}/en/packages`,
          "x-default": `${SITE_URL}/ar/packages`,
        },
      },

      openGraph: {
        title:
          locale === "ar"
            ? "الباقات"
            : "Packages",

        description:
          locale === "ar"
            ? "باقات إتمام القانونية والاستشارية"
            : "Etmam Packages",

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
            width: 192,
            height: 192,
          },
        ],
      },

      twitter: {
        card: "summary_large_image",

        title:
          locale === "ar"
            ? "الباقات"
            : "Packages",

        description:
          locale === "ar"
            ? "باقات إتمام القانونية والاستشارية"
            : "Etmam Packages",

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
        ar: `${SITE_URL}/ar/packages`,
        en: `${SITE_URL}/en/packages`,
        "x-default": `${SITE_URL}/ar/packages`,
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

  const consultingServicesData =
    await getConsultingServicesData();

  const servicesData = {
    legal: legalServicesData?.data,
    consulting: consultingServicesData?.data,
  };

  const partenersData =
    await getpartenersData();

  const plansData =
    await getLegalplansData();

  return (
    <>
      <SeoExtras identifier="plans" />

      <Header />

      <Plans
        plansData={plansData?.data}
      />

      <Request
        servicesData={servicesData}
      />

      <PaymentMethods
        partenersData={partenersData?.data}
      />
    </>
  );
};

export default Page;
