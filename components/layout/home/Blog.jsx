import Image from "next/image";
import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export const Blog = ({ blogs: Blogs }) => {
  const t = useTranslations("home");
  const locale = useLocale();
  const blogs = Blogs.map((item) => {
    const createdDate = item.createdAt ? new Date(item.createdAt) : new Date();
    return {
      id: item?.id,
      title: locale === "ar" ? item.titleAr : item.titleEn,
      date: createdDate.toLocaleDateString(locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      location: item?.location,
      image: item?.img,
      day: new Date().getDate(),
      month: createdDate.toLocaleDateString(locale, { month: "short" }),
      year: createdDate.getFullYear(),
      slug: item?.slug,
      isPublished:item?.isPublished
    };
  }).slice(-3)

  return (
    <section
      className="
        relative
        my-10
        mx-auto
        w-[85%]
        overflow-hidden
      "
    >
      {/* Title */}
      <div className="relative w-full text-start flex mr-auto mb-10">
        <h2
          className="
            text-xl
            lg:text-3xl
            font-semibold
            text-[#11613A]
            text-start
            relative
          "
        >
          {t("blog.sectionTitle")}
          <span
            className="
                absolute
                bottom-2
                -end-19
                md:-end-19
                w-16
                h-[3px]
                rounded-full
                bg-[#90C054]
              "
          />
        </h2>
      </div>

      {/* Blog Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.filter((e)=>e.isPublished).map((blog) => (
          <Link href={`/blog/${blog.slug}`} prefetch={true} key={blog.id} className="group cursor-pointer">
            {/* Image */}
            <div className="relative aspect-[16/10] ">
              <Image
                src={blog.image || "/images/blog.jpg"}
                alt={blog.title || "blog post"}
                fill
                sizes="(max-width: 768px) 85vw, (max-width: 1024px) 40vw, 28vw"
                className="
                  object-cover
                  transition-all
                  duration-500

                "
              />

              {/* Date Box */}

              <span
                className="text-3xl font-bold
                    text-white
                    absolute
                    bottom-0
                    end-0
                    flex
                    justify-center
                    items-center
                    bg-[#11613A]
                    w-[68.87px]
                    h-12
                "
              >
                {blog.day}
              </span>

              <div className="flex w-full justify-between items-center   absolute  -bottom-7  end-0 ">
                <p className="text-md text-gray-500 ">
                  {blog.location} • {blog.date}
                </p>
                <span
                  className="text-sm 
                text-white
                py-1
                w-[68.87px]
                
                flex
                justify-center
                items-center
                bg-[#0D4F30]
                "
                >
                  {blog.month} {blog.year}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="pt-4 text-start">
              <h3
                className="
                  text-xl
                  font-bold
                  text-[#222]
                  mt-4
                  leading-[1.8]
                  hover:text-[#11613A]
                  transition-all
                  duration-300
                "
              >
                {blog.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
