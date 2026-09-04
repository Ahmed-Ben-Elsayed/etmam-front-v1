import { Content } from "../../../../components/layout/Blog/Content";
import { Header } from "../../../../components/layout/Blog/Header";
import { SeoExtras } from "../../../../components/seo/SeoExtras";

import {
  getBlogsAllData,
  getBlogsData,
} from "../../../../services/blogs";

import { getSeoData } from "../../../../services/seo";


export async function generateMetadata({ params }) {
  const { locale } = await params;

  const Seo = await getSeoData("blog");
  const seo = Seo?.data;

  const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";
  const defaultImage =
  `${SITE_URL}/logo.png`;
  const currentUrl = `${SITE_URL}/${locale}/blog`;

  if (!seo) {
    return {
      metadataBase: new URL(SITE_URL),

      title:
        locale === "ar"
          ? "المدونة"
          : "Blogs",

      description:
        locale === "ar"
          ? "مقالات ومدونات إتمام"
          : "Etmam Articles and Blogs",

      alternates: {
        canonical: currentUrl,

        languages: {
          ar: `${SITE_URL}/ar/blog`,
          en: `${SITE_URL}/en/blog`,
          "x-default": `${SITE_URL}/ar/blog`,
        },
      },
    };
  }

const imageUrl =
  seo?.ogImage &&
  seo.ogImage !== "/" &&
  seo.ogImage.trim() !== ""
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
        ar: `${SITE_URL}/ar/blog`,
        en: `${SITE_URL}/en/blog`,
        "x-default": `${SITE_URL}/blog`,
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
              url: imageUrl ||  defaultImage,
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
        ? [imageUrl || defaultImage]
        : [],
    },
  };
}

export default async function BlogPage(props) {
  const searchParams = await props.searchParams;

  const page =
    Number(searchParams?.page) || 1;

  const search =
    searchParams?.search || "";

  const category =
    searchParams?.category || "";

  const blogsData = await getBlogsData({
    page,
    search,
    category,
    limit: 10,
  });

  const blogData =
    await getBlogsAllData();

  return (
    <main>
      <SeoExtras identifier="blog" />

      <Header
        headerData={blogData?.data?.header}
      />

      <Content
        blogsData={blogsData}
        categories={blogData?.data?.categories}
      />
    </main>
  );
}
