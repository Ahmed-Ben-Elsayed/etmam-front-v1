import { Suspense } from "react";

import { Header } from "../../../components/layout/home/Header";
import { About } from "../../../components/layout/home/About";
import { Services } from "../../../components/layout/home/Services";
import { Plans } from "../../../components/layout/home/Plans";
import { HowRequest } from "../../../components/layout/home/HowRequest";
import { Ads } from "../../../components/layout/home/Ads";
import { WhatIntro } from "../../../components/layout/home/WhatIntro";
import { Blog } from "../../../components/layout/home/Blog";
import { Advertment } from "../../../components/layout/home/Advertment";
import { Parteners } from "../../../components/layout/home/Parteners";
import { SeoExtras } from "../../../components/seo/SeoExtras";

import { getHomeData } from "../../../services/home";
import { getLegalSerevicesData } from "../../../services/legalservices";
import { getConsultingServicesData } from "../../../services/consultingservices";
import { getLegalplansData } from "../../../services/plans";
import { getBlogsData } from "../../../services/blogs";
import { getadvertsData } from "../../../services/advert";
import { getpartenersData } from "../../../services/parteners";
import { getSeoData } from "../../../services/seo";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const Seo = await getSeoData("home");
  const seo = Seo?.data;

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const currentUrl = `${SITE_URL}/${locale}`;

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),
      title: locale === "ar" ? "إتمام" : "Etmam",
      description:
        locale === "ar"
          ? "موقع إتمام"
          : "Etmam Website",
      alternates: {
        canonical: currentUrl,
        languages: {
          ar: `${SITE_URL}/ar`,
          en: `${SITE_URL}/en`,
          "x-default": SITE_URL,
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
        ? seo.keywordsAr?.split(",").map((k) => k.trim())
        : seo.keywordsEn?.split(",").map((k) => k.trim()),

    alternates: {
      canonical: currentUrl,
      languages: {
        ar: `${SITE_URL}/ar`,
        en: `${SITE_URL}/en`,
        "x-default": `${SITE_URL}/ar`,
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

export default async function Home() {
  const homeData = await getHomeData();

  const homeServicesSource =
    homeData?.data?.homeServicesSource || "LEGAL";

  const [
    homeServicesData,
    plansData,
    blogsData,
    advertsData,
    partnersData,
  ] = await Promise.all([
    homeServicesSource === "CONSULTING"
      ? getConsultingServicesData()
      : getLegalSerevicesData(),

    getLegalplansData(),
    getBlogsData({ limit: 3 }),
    getadvertsData(),
    getpartenersData(),
  ]);

  const homeServices =
    homeServicesData?.data?.services || [];

  return (
    <main>
      <SeoExtras identifier="home" />

      <Header headerData={homeData?.data?.header} />

      <About aboutData={homeData?.data?.about} />

      <Services
        Services={homeServices}
        serviceType={
          homeServicesSource === "CONSULTING"
            ? "consulting"
            : "legal"
        }
      />

      <Plans Plans={plansData?.data} />

      <HowRequest />

      <Ads ads={homeData?.data?.ads} />

      <WhatIntro
        Services={homeData?.data?.services}
      />

      <Suspense fallback={null}>
        <Blog blogs={blogsData?.data} />
      </Suspense>

      <Suspense fallback={null}>
        <Advertment
          advertsData={advertsData?.data}
        />
      </Suspense>

      <Suspense fallback={null}>
        <Parteners
          partners={partnersData?.data}
        />
      </Suspense>
    </main>
  );
}
