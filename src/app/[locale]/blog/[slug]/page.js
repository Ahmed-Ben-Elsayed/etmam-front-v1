import React from "react";
import { Header } from "../../../../../components/layout/Blog/Header";
import { SingleContent } from "../../../../../components/layout/Blog/SingleContent";
import { SeoExtras } from "../../../../../components/seo/SeoExtras";

import {
  getBlogDataBySlug,
  getBlogsAllData,
} from "../../../../../services/blogs";


export async function generateMetadata({ params }) {
  const { locale, slug } = await params;

  const blog = await getBlogDataBySlug(slug);
  const seo = blog?.data?.seo;

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

  const currentUrl =
    `${SITE_URL}/${locale}/blog/${slug}`;

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),

      title:
        locale === "ar"
          ? blog?.data?.titleAr || "إتمام"
          : blog?.data?.titleEn || "Etmam",

      description:
        locale === "ar"
          ? blog?.data?.descAr
          : blog?.data?.descEn,

      alternates: {
        canonical: currentUrl,

        languages: {
          ar: `${SITE_URL}/ar/blog/${slug}`,
          en: `${SITE_URL}/en/blog/${slug}`,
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
        ar: `${SITE_URL}/ar/blog/${slug}`,
        en: `${SITE_URL}/en/blog/${slug}`,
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

      type: "article",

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

  const blogData =
    await getBlogsAllData();

  const singleBlogData =
    await getBlogDataBySlug(slug);

  const seo =
    singleBlogData?.data?.seo;

  return (
    <>
      <SeoExtras seo={seo} />

      <Header
        headerData={blogData?.data?.header}
      />

      <SingleContent
        singleBlogData={singleBlogData?.data}
        Categories={blogData?.data?.categories}
        RecentPosts={blogData?.data?.recentlyAdded}
      />
    </>
  );
};

export default Page;
