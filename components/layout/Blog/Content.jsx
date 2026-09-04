"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { BlogCategories } from "./BlogCategories";
import { BlogPostCard } from "./BlogPostCard";
import { BlogRecentPosts } from "./BlogRecentPosts";
import { BlogSearch } from "../../ui/BlogSearch";
import Image from "next/image";
import { useLocale } from "next-intl";

export const Content = ({ blogsData, categories:c }) => {
  const locale = useLocale();

  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPage = Number(searchParams.get("page")) || 1;
  const currentSearch = searchParams.get("search") || "";

  const posts = blogsData?.data || [];
  const pagination = blogsData?.pagination;

  const handleSearch = (value) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    params.set("page", "1");

    router.push(`?${params.toString()}`);
  };

  const handlePageChange = (page) => {
    const params = new URLSearchParams(searchParams);

    params.set("page", page);

    router.push(`?${params.toString()}`);
  };

  const categories =
    c.map((post) => ({
      id: post?.id,
      title: locale === "ar" ? post.titleAr : post?.titleEn,
      image: post?.img,
      slug: post?.slug,
    })) || [];

  const recentPosts = blogsData?.recentlyAdded.map((post) => ({
    id: post.id,
    title: locale === "ar" ? post.titleAr : post.titleEn,
    date: new Date(post.createdAt).toLocaleDateString(
      locale === "ar" ? "ar-EG" : "en-US",
    ),
    image: post.img,
    category: locale === "ar" ? post.category?.titleAr : post.category?.titleEn,
    slug: post.slug,
  }));

  return (
    <section className="relative w-full py-10 lg:py-10">
      <Image
        src="/images/Ellipse154.png"
        alt="ellipse"
        width={120}
        height={100}
        className="absolute h-auto w-auto top-40 end-0 -translate-y-1/4 opacity-40 pointer-events-none"
      />

      <Image
        src="/images/Ellipse154.png"
        alt="ellipse"
        width={120}
        height={100}
        className={`absolute h-auto w-auto bottom-50 start-0 -translate-y-1/4 opacity-40 pointer-events-none ${
          locale === "ar" ? "rotate-180" : ""
        }`}
      />

      <div className="mx-auto w-[85%] max-w-7xl">
        <div className="my-5">
          <BlogSearch defaultValue={currentSearch} onSearch={handleSearch} />
        </div>

        <div className="flex flex-col-reverse gap-8 lg:flex-row">
          <aside className="w-full space-y-6 lg:w-[320px]">
            <BlogCategories items={categories} />
            <BlogRecentPosts items={recentPosts} />
          </aside>

          <div className="flex-1 space-y-10">
            {posts.length > 0 ? (
              posts.filter((e)=>e.isPublished).map((post) => (
                <BlogPostCard
                  key={post.id}
                  post={{
                    id: post.id,
                    slug: post.slug,

                    image: post.img,

                    category:
                      locale === "ar"
                        ? post.category?.titleAr
                        : post.category?.titleEn,

                    badge:
                      locale === "ar"
                        ? post.category?.titleAr
                        : post.category?.titleEn,

                    title: locale === "ar" ? post.titleAr : post.titleEn,

                    excerpt: locale === "ar" ? post.descAr : post.descEn,

                    date: new Date(post.createdAt).toLocaleDateString(
                      locale === "ar" ? "ar-EG" : "en-US",
                    ),

                    comments: post.comments?.length || 0,

                    author: post.createdBy,

                    readTime: post.readTime,
                  }}
                />
              ))
            ) : (
              <div className="rounded-xl border p-8 text-center">
                لا توجد مقالات
              </div>
            )}

            {pagination?.totalPages > 1 && (
              <div className="flex justify-center pt-2">
                <div className="flex items-center gap-2 flex-wrap">
                  {Array.from(
                    {
                      length: pagination.totalPages,
                    },
                    (_, index) => {
                      const page = index + 1;

                      return (
                        <button
                          key={page}
                          type="button"
                          onClick={() => handlePageChange(page)}
                          className={`grid h-8 w-8 place-items-center rounded-full text-sm font-semibold transition ${
                            currentPage === page
                              ? "bg-[#11613A] text-white"
                              : "border border-[#D1D5DB] bg-white text-[#111827]"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    },
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
