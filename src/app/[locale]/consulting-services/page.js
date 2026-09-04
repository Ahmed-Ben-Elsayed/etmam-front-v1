import React from "react";

import { Advertment } from "../../../../components/layout/home/Advertment";
import { Header } from "../../../../components/layout/consultingServices/Header";
import { Services } from "../../../../components/layout/consultingServices/ConsultingServices";
import { SeoExtras } from "../../../../components/seo/SeoExtras";

import { getConsultingServicesData } from "../../../../services/consultingservices";
import { getadvertsData } from "../../../../services/advert";
import { getSeoData } from "../../../../services/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const Seo = await getSeoData("consulting-services");
  const seo = Seo?.data;

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const currentUrl =
    `${SITE_URL}/${locale}/consulting-services`;

  const defaultImage =
    `${SITE_URL}/images/image%204.png`;

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),

      title:
        locale === "ar"
          ? "الخدمات الاستشارية"
          : "Consulting Services",

      description:
        locale === "ar"
          ? "الخدمات الاستشارية المقدمة من إتمام"
          : "Etmam Consulting Services",

      alternates: {
        canonical: currentUrl,

        languages: {
          ar: `${SITE_URL}/ar/consulting-services`,
          en: `${SITE_URL}/en/consulting-services`,
          "x-default": `${SITE_URL}/ar/consulting-services`,
        },
      },

      openGraph: {
        title:
          locale === "ar"
            ? "الخدمات الاستشارية"
            : "Consulting Services",

        description:
          locale === "ar"
            ? "الخدمات الاستشارية المقدمة من إتمام"
            : "Etmam Consulting Services",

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
            ? "الخدمات الاستشارية"
            : "Consulting Services",

        description:
          locale === "ar"
            ? "الخدمات الاستشارية المقدمة من إتمام"
            : "Etmam Consulting Services",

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
        ar: `${SITE_URL}/ar/consulting-services`,
        en: `${SITE_URL}/en/consulting-services`,
        "x-default": `${SITE_URL}/ar/consulting-services`,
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
  const consultingServicesData =
    await getConsultingServicesData();

  const advertsData =
    await getadvertsData();

  return (
    <>
      <SeoExtras identifier="consulting-services" />

      <Header
        headerData={
          consultingServicesData?.data?.header
        }
      />

      <Services
        servicesData={
          consultingServicesData?.data?.services
        }
      />

      <Advertment
        advertsData={advertsData?.data}
      />
    </>
  );
};

export default Page;
