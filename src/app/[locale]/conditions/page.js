import React from "react";

import { Conditions } from "../../../../components/layout/conditions/Conditions";
import { SeoExtras } from "../../../../components/seo/SeoExtras";

import { gettermsData } from "../../../../services/terms";
import { getSeoData } from "../../../../services/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const Seo = await getSeoData("Conditions");
  const seo = Seo?.data;

  if (!seo) {
    return {
      title:
        locale === "ar"
          ? "الشروط والأحكام"
          : "Terms & Conditions",

      description:
        locale === "ar"
          ? "الشروط والأحكام الخاصة بإتمام"
          : "Etmam Terms & Conditions",
    };
  }

  return {
    title: locale === "ar" ? seo.titleAr : seo.titleEn,

    description:
      locale === "ar"
        ? seo.descriptionAr
        : seo.descriptionEn,

    keywords:
      locale === "ar"
        ? seo.keywordsAr?.split(",").map((k) => k.trim())
        : seo.keywordsEn?.split(",").map((k) => k.trim()),

    alternates: {
      canonical: seo.canonicalUrl,
    },

    robots: {
      index: seo.indexable,
      follow: seo.indexable,
    },

    openGraph: {
      title: locale === "ar" ? seo.titleAr : seo.titleEn,

      description:
        locale === "ar"
          ? seo.descriptionAr
          : seo.descriptionEn,

      url: seo.canonicalUrl,

      images: seo.ogImage
        ? [
            {
              url: seo.ogImage,
              width: 1200,
              height: 630,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",

      title: locale === "ar" ? seo.titleAr : seo.titleEn,

      description:
        locale === "ar"
          ? seo.descriptionAr
          : seo.descriptionEn,

      images: seo.ogImage ? [seo.ogImage] : [],
    },
  };
}

const Page = async () => {
  const termsData = await gettermsData();

  return (
    <>
      <SeoExtras identifier="Conditions" />

      <Conditions termsData={termsData?.data} />
    </>
  );
};

export default Page;
