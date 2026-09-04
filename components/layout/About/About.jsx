"use client";
import Image from "next/image";
import React from "react";
import { useLocale, useTranslations } from "next-intl";

export const About = ({aboutData}) => {
  const t = useTranslations("home");
  const locale = useLocale();
  return (
    <section
      className="
        relative
        pt-24
        mx-auto
        w-[85%]
      "
    >
      {/* Waves */}
      <Image
        src="/images/waves.png"
        alt={t("about.waveAlt")}
        width={100}
        height={100}
        className="
          absolute
          top-20
          start-0
          w-35
          h-auto
        "
      />

      <div
        className="
          flex
          flex-col
          lg:flex-row
          justify-between
          items-start
          gap-16
          py-16

        "
      >
        {/* Content */}
        <div
          className="
            about-content
            w-full
            lg:w-[46%]
            flex
            flex-col
            gap-3
            text-start
          "
        >
          {/* Small Title */}
          <div className="relative w-[100%] text-start flex   mr-auto">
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
              {t("about.smallTitle")}
              <span
                className="
                absolute
                bottom-2
                -inset-e-19
                md:-inset-e-19
                w-16
                h-[3px]
                rounded-full
                bg-[#90C054]
              "
              />
            </h2>
          </div>

          {/* Main Title */}
          <h3
            className="
              text-2xl
              lg:text-3xl
              font-semibold
              leading-[44px]
              lg:leading-[44px]
              text-[#1B1B1B]
            "
          >
            {locale==="ar" ? aboutData?.titleAr : aboutData?.titleEn}
          </h3>

          {/* Description */}
          <p
            className="
              text-[#666]
              text-[17px]
              leading-[35px]
            "
          >
            {locale==="ar" ? aboutData?.descAr : aboutData?.descEn}
          </p>
        </div>
        {/* Images */}
        <div
          className="
            relative
            w-full
            lg:w-[45%]
            flex
            justify-center
          "
        >
          <div className="relative flex  flex-col justify-center items-center gap-5">
            {/* Main Image */}
            <Image
              width={420}
              height={420}
              src="/images/top.png"
              alt={t("about.imageAlt")}
              className="
                  h-auto
                  w-auto
                object-cover
              "
            />

            {/* Secondary Image */}
            <Image
              width={420}
              height={420}
              src="/images/middle.png"
              alt={t("about.imageAlt")}
              className="
               h-auto
               w-auto
               object-cover
              "
            />
            {/* third Image */}
            <Image
              width={190}
              height={180}
              src="/images/down.png"
              alt={t("about.imageAlt")}
              className={`
                absolute
                -bottom-13
                ${locale === "ar" ? "md:-start-3 -start-1" : "-end-2"}
                
                
                object-contain
                w-50 h-auto
                `}
            />

            {/* Counter */}
            <div
              className="
              w-fit
                absolute
                md:-bottom-8
                rounded
                md:start-40
                -bottom-10
                start-43
                text-white
                !px-3
                py-3
                z-20
                shadow-xl
                bg-linear-to-br
                from-[#90C054]
                to-[#11613A]
              "
            >
              <h3 className="text-4xl text-center font-extrabold">{aboutData?.counter}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
