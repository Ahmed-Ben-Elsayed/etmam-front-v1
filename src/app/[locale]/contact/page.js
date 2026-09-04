import { Header } from "../../../../components/layout/Contact/Header";
import { Contact } from "../../../../components/layout/Contact/Contact";
import { PaymentMethods } from "../../../../components/layout/Packges/PaymentMethods";
import { Map } from "../../../../components/layout/Contact/Map";
import { SeoExtras } from "../../../../components/seo/SeoExtras";

import {
  getcontactData,
  getcontactHeaderData,
} from "../../../../services/contact";

import { getpartenersData } from "../../../../services/parteners";
import { getSeoData } from "../../../../services/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const Seo = await getSeoData("contact");
  const seo = Seo?.data;

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const currentUrl =
    `${SITE_URL}/${locale}/contact`;

  const defaultImage =
    `${SITE_URL}/logo.png`;

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),

      title:
        locale === "ar"
          ? "تواصل معنا"
          : "Contact Us",

      description:
        locale === "ar"
          ? "تواصل مع فريق إتمام"
          : "Contact Etmam Team",

      alternates: {
        canonical: currentUrl,

        languages: {
          ar: `${SITE_URL}/ar/contact`,
          en: `${SITE_URL}/en/contact`,
          "x-default": `${SITE_URL}/contact`,
        },
      },

      openGraph: {
        title:
          locale === "ar"
            ? "تواصل معنا"
            : "Contact Us",

        description:
          locale === "ar"
            ? "تواصل مع فريق إتمام"
            : "Contact Etmam Team",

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
            ? "تواصل معنا"
            : "Contact Us",

        description:
          locale === "ar"
            ? "تواصل مع فريق إتمام"
            : "Contact Etmam Team",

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
        ar: `${SITE_URL}/ar/contact`,
        en: `${SITE_URL}/en/contact`,
        "x-default": `${SITE_URL}/contact`,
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

const Page = async ({ searchParams }) => {
  const contactData = await getcontactData();
  const partenersData = await getpartenersData();
  const headerData = await getcontactHeaderData();
  const resolvedSearchParams = await searchParams;
  const defaultTopic =
    typeof resolvedSearchParams?.topic === "string"
      ? resolvedSearchParams.topic
      : typeof resolvedSearchParams?.subject === "string"
        ? resolvedSearchParams.subject
        : "";

  return (
    <>
      <SeoExtras identifier="contact" />

      <Header headerData={headerData?.data} />

      <Contact
        contactData={contactData?.data}
        defaultTopic={defaultTopic}
      />

      <PaymentMethods
        partenersData={partenersData?.data}
      />

      <Map />
    </>
  );
};

export default Page;
