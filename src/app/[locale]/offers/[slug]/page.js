import React from "react";
import { notFound } from "next/navigation";

import { SeoExtras } from "../../../../../components/seo/SeoExtras";
import { OfferDetails } from "../../../../../components/layout/Offers/OfferDetails";
import { getOfferDataBySlug } from "../../../../../services/offers";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

const resolveImageUrl = (image) => {
  if (!image) return "";
  return image.startsWith("http") ? image : `${SITE_URL}${image}`;
};

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const offerData = await getOfferDataBySlug(slug);
  const offer = offerData?.data;
  const seo = offer?.seo;
  const currentUrl = `${SITE_URL}/${locale}/offers/${slug}`;
  const defaultImage = `${SITE_URL}/logo.png`;
  const imageUrl =
    resolveImageUrl(seo?.ogImage) ||
    resolveImageUrl(offer?.img) ||
    defaultImage;

  if (!offer) {
    return {
      metadataBase: new URL(SITE_URL),
      title: locale === "ar" ? "العروض" : "Offers",
      description:
        locale === "ar"
          ? "عرض التفاصيل الخاصة بالعرض"
          : "Offer details page",
      alternates: {
        canonical: currentUrl,
        languages: {
          ar: `${SITE_URL}/ar/offers/${slug}`,
          en: `${SITE_URL}/en/offers/${slug}`,
          "x-default": `${SITE_URL}/ar/offers/${slug}`,
        },
      },
    };
  }

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),
      title: locale === "ar" ? offer.titleAr : offer.titleEn,
      description: locale === "ar" ? offer.descAr : offer.descEn,
      alternates: {
        canonical: currentUrl,
        languages: {
          ar: `${SITE_URL}/ar/offers/${slug}`,
          en: `${SITE_URL}/en/offers/${slug}`,
          "x-default": `${SITE_URL}/ar/offers/${slug}`,
        },
      },
      openGraph: {
        title: locale === "ar" ? offer.titleAr : offer.titleEn,
        description: locale === "ar" ? offer.descAr : offer.descEn,
        url: currentUrl,
        siteName: "Etmam",
        locale: locale === "ar" ? "ar_SA" : "en_US",
        type: "website",
        images: [
          {
            url: imageUrl,
            width: 1200,
            height: 630,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: locale === "ar" ? offer.titleAr : offer.titleEn,
        description: locale === "ar" ? offer.descAr : offer.descEn,
        images: [imageUrl],
      },
    };
  }

  return {
    metadataBase: new URL(SITE_URL),
    title: locale === "ar" ? seo.titleAr : seo.titleEn,
    description: locale === "ar" ? seo.descriptionAr : seo.descriptionEn,
    keywords:
      locale === "ar"
        ? seo.keywordsAr?.split(",").map((k) => k.trim())
        : seo.keywordsEn?.split(",").map((k) => k.trim()),
    alternates: {
      canonical: currentUrl,
      languages: {
        ar: `${SITE_URL}/ar/offers/${slug}`,
        en: `${SITE_URL}/en/offers/${slug}`,
        "x-default": `${SITE_URL}/ar/offers/${slug}`,
      },
    },
    robots: {
      index: seo.indexable,
      follow: seo.indexable,
    },
    openGraph: {
      title: locale === "ar" ? seo.titleAr : seo.titleEn,
      description: locale === "ar" ? seo.descriptionAr : seo.descriptionEn,
      url: currentUrl,
      siteName: "Etmam",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: locale === "ar" ? seo.titleAr : seo.titleEn,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: locale === "ar" ? seo.titleAr : seo.titleEn,
      description: locale === "ar" ? seo.descriptionAr : seo.descriptionEn,
      images: [imageUrl],
    },
  };
}

const Page = async ({ params }) => {
  const { slug } = await params;
  const offerData = await getOfferDataBySlug(slug);
  const offer = offerData?.data;

  if (!offer) {
    notFound();
  }

  return (
    <>
      <SeoExtras seo={offer?.seo} />
      <OfferDetails offer={offer} />
    </>
  );
};

export default Page;
