import Image from "next/image";
import React from "react";
import { ReusableLink } from "../../ui/ReusableLink";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useLocale, useTranslations } from "next-intl";

export const Advertment = ({advertsData}) => {
  const t = useTranslations("home");
  const locale = useLocale();
  const dir = locale === "en" ? "rtl" : "ltr";
  
  const advert = advertsData?.[0];
  
  const title = locale === "ar" ? advert?.titleAr : advert?.titleEn;
  const image = advert?.img;
  return (
    <section
      dir={dir}
      className="
        relative
        my-10
        mx-auto
        w-[85%]
        overflow-hidden
      "
    >
      <div
        className="
          relative
          grid
          grid-cols-1
          lg:grid-cols-12
          rounded-[25px]
          overflow-hidden
        "
      >
        {/* Left Content */}
        <div
          className="relative  bg-linear-to-tr
          to-[#0b4c2c]
          from-[#2A9A5BFA] col-span-7 flex flex-col justify-center items-end text-center px-6 py-14"
        >
          {/* Circle Shape Top */}
          <div
            className="
              absolute
              -top-17
              -end-17  
              w-55
              h-55
              border-[35px]
              border-[#4DB36D]
              rounded-full
              opacity-40
            "
          />

          {/* Circle Shape Bottom */}
          <div
            className="
              absolute
              -bottom-22
              -start-20
              w-55
              h-55
              z-30
              border-[35px]
              border-[#4DB36D]
              rounded-full
              opacity-20
            "
          />

          <h2
            className="
              text-white
              text-2xl
              lg:text-4xl
              leading-[1.8]
              font-bold
              max-w-[650px]
              text-end
              z-40
            "
          >
            {title || t("advertisement.title")}
          </h2>

          <ReusableLink
            href={"/contact"}
            title={t("advertisement.buttonStart")}
            className="
            bg-white mt-3 z-40 !text-[#11613A]  hover:!text-white hover:border-white px-10 font-semibold !rounded  !text-lg
            "
            icon={FaArrowLeftLong}
          />
        </div>

        {/* Right Image */}
        <div className="relative min-h-[350px] bg-[#1e7647]  col-span-5">
          <Image
            src={image || "/images/blog.jpg"}
            alt={title || "advertisement"}
            fill
            sizes="(max-width: 1024px) 85vw, 35vw"
            className="object-cover"
             fetchPriority="high"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-[#000]/30" />

          {/* Text */}
          <div
            className="
              absolute
              bottom-10
              start-8
              text-white
              text-right
            "
          ></div>
        </div>
      </div>
    </section>
  );
};
