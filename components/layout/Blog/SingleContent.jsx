import Image from "next/image";
import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { BlogSearch } from "../../ui/BlogSearch";
import { BlogCategories } from "./BlogCategories";
import { BlogPostCard } from "./BlogPostCard";
import { BlogRecentPosts } from "./BlogRecentPosts";
import { Comment } from "./Comment";

export const SingleContent = ({ singleBlogData, Categories, RecentPosts }) => {
  const t = useTranslations("home");
  const locale = useLocale();

  const blogPosts = [
    {
      id: singleBlogData?.id,

      image: singleBlogData?.img,

      category:
        locale === "ar"
          ? singleBlogData?.category?.titleAr
          : singleBlogData?.category?.titleEn,

      badge:
        locale === "ar"
          ? singleBlogData?.category?.titleAr
          : singleBlogData?.category?.titleEn,

      title:
        locale === "ar" ? singleBlogData?.titleAr : singleBlogData?.titleEn,

      excerpt:
        locale === "ar" ? singleBlogData?.descAr : singleBlogData?.descEn,

      desc:
        locale === "ar" ? singleBlogData?.contentAr : singleBlogData?.contentEn,

      date: new Date(singleBlogData?.createdAt).toLocaleDateString(
        locale === "ar" ? "ar-EG" : "en-US",
      ),

      comments: singleBlogData?.comments?.length || 0,

      author: singleBlogData?.createdBy,

      readTime: singleBlogData?.readTime,

      slug: singleBlogData?.slug,
    },
  ];

  const categories = Categories?.map((category) => ({
    id: category.id,
    title: locale === "ar" ? category.titleAr : category.titleEn,
    image: category.img,
    slug:category?.slug
  })) || [
    {
      id: 1,
      title: t("blog.categories.1.title"),
      image: "/images/Rectangle 3465114 (3).png",
    },
    {
      id: 2,
      title: t("blog.categories.2.title"),
      image: "/images/Rectangle 3465115 (1).png",
    },
    {
      id: 3,
      title: t("blog.categories.3.title"),
      image: "/images/optimized/logo.webp",
    },
    {
      id: 4,
      title: t("blog.categories.4.title"),
      image: "/images/Rectangle 3465106.png",
    },
  ];

  const recentPosts = RecentPosts?.map((post) => ({
    id: post.id,
    title: locale === "ar" ? post.titleAr : post.titleEn,
    date: new Date(post.createdAt).toLocaleDateString(
      locale === "ar" ? "ar-EG" : "en-US",
    ),
    image: post.img,
    category: locale === "ar" ? post.category?.titleAr : post.category?.titleEn,
    slug: post.slug,
  })) || [
    {
      id: 1,
      title: t("blog.recentPosts.1.title"),
      date: t("blog.recentPosts.1.date"),
      image: "/images/Rectangle 3465114 (3).png",
      category: t("blog.recentPosts.1.category"),
    },
    {
      id: 2,
      title: t("blog.recentPosts.2.title"),
      date: t("blog.recentPosts.2.date"),
      image: "/images/Rectangle 3465115 (1).png",
      category: t("blog.recentPosts.2.category"),
    },
    {
      id: 3,
      title: t("blog.recentPosts.3.title"),
      date: t("blog.recentPosts.3.date"),
      image: "/images/optimized/logo.webp",
      category: t("blog.recentPosts.3.category"),
    },
  ];
  return (
    <section className=" relative w-full py-10 lg:py-10">
      <Image
        src="/images/Ellipse154.png"
        alt="ellipse"
        width={120}
        height={100}
        className="absolute h-auto w-auto top-40 left-0  -translate-y-1/4 opacity-40 pointer-events-none"
      />
      <Image
        src="/images/Ellipse154.png"
        alt="ellipse"
        width={120}
        height={100}
        className="absolute  h-auto w-auto bottom-50 rotate-180 start-0 -translate-y-1/4 opacity-40 pointer-events-none"
      />
      <div className="mx-auto w-[85%] max-w-7xl">
        <div className="flex flex-col-reverse gap-8 lg:flex-row">
          <aside className="w-full space-y-6 lg:w-[320px]">
            <BlogCategories items={categories} />
            <BlogRecentPosts items={recentPosts} />
          </aside>

          <div className="flex-1 space-y-10">
            {blogPosts.map((post) => (
              <BlogPostCard key={post.id} post={post} inside={false} />
            ))}
            <Comment
              comments={singleBlogData?.comments}
              blogid={singleBlogData?.id}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
