import React from "react";
import { Header } from "../../../../components/layout/About/Header";
import { About } from "../../../../components/layout/About/About";
import { Sucess } from "../../../../components/layout/About/Sucess";
import { Advertment } from "../../../../components/layout/home/Advertment";
import { Ads } from "../../../../components/layout/About/Ads";
import { WhatChoice } from "../../../../components/layout/About/WhatChoice";
import { SeoExtras } from "../../../../components/seo/SeoExtras";

import { getadvertsData } from "../../../../services/advert";
import { getAboutData } from "../../../../services/about";
import { getSeoData } from "../../../../services/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const Seo = await getSeoData("about");
  const seo = Seo?.data;

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const currentUrl = `${SITE_URL}/${locale}/about`;

  const defaultImage =
    `${SITE_URL}/logo.png`;

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),

      title:
        locale === "ar"
          ? "من نحن"
          : "About Us",

      description:
        locale === "ar"
          ? "تعرف على شركة إتمام"
          : "Learn more about Etmam",

      alternates: {
        canonical: currentUrl,

        languages: {
          ar: `${SITE_URL}/ar/about`,
          en: `${SITE_URL}/en/about`,
          "x-default": `${SITE_URL}/ar/about`,
        },
      },

      openGraph: {
        title:
          locale === "ar"
            ? "من نحن"
            : "About Us",

        description:
          locale === "ar"
            ? "تعرف على شركة إتمام"
            : "Learn more about Etmam",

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
            ? "من نحن"
            : "About Us",

        description:
          locale === "ar"
            ? "تعرف على شركة إتمام"
            : "Learn more about Etmam",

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
        ar: `${SITE_URL}/ar/about`,
        en: `${SITE_URL}/en/about`,
        "x-default": `${SITE_URL}/ar/about`,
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
  const advertsData = await getadvertsData();
  const aboutData = await getAboutData();

  return (
    <>
      <SeoExtras identifier="about" />

      <Header headerData={aboutData?.data?.header} />

      <About aboutData={aboutData?.data?.about} />

      <Sucess visionData={aboutData?.data?.vision} />

      <Ads adsData={aboutData?.data?.ads} />

      <WhatChoice
        WhatChoice={aboutData?.data?.whyChoice}
      />

      <Advertment advertsData={advertsData?.data} />
    </>
  );
};

export default Page;
