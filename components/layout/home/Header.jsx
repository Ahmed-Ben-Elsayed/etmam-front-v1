import React from "react";
import { ReusableLink } from "../../ui/ReusableLink";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

export const Header = ({ headerData }) => {
  const t = useTranslations("home");
  const locale = useLocale();
  return (
    <header className="w-full pt-20 min-h-screen flex flex-col items-center text-center overflow-hidden">
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center w-[85%] mx-auto flex-1 gap-10 py-10">
        {/* Left Content */}
        <div className="header-right text-start w-full lg:w-[50%] text-white flex flex-col gap-6 justify-center items-start">
          <h1 className="text-2xl lg:text-5xl font-bold">
            {locale === "ar"
              ? headerData?.titleAr
              : headerData?.titleEn || t("header.title")}
          </h1>

          <h2 className="leading-11.25 lg:leading-17.5 text-3xl lg:text-5xl font-bold">
            {locale === "ar"
              ? headerData?.contentAr
              : headerData?.contentEn || t("header.subtitle")}
          </h2>

          <p className="text-[16px] lg:text-[18px] leading-7.5 font-normal text-gray-200">
            {locale === "ar"
              ? headerData?.descAr
              : headerData?.descEn || t("header.description")}
          </p>

          <div className="header-btns flex flex-wrap gap-4">
            <ReusableLink
              title={t("header.buttonServices")}
              href={"/Premium-Residency"}
              className="
                hover:text-white
                font-semibold!
                text-[15px]
                py-3
                px-6
                hover:border-[white]
              "
            />

            <ReusableLink
              transperant={true}
              title={t("header.buttonContact")}
              href={"/contact"}
              className="
                text-[15px]
                py-3
                px-6
                hover:border-[#90C054]
                font-semibold!
              "
            />
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full lg:w-[45%] flex justify-center">
          <Image
            alt="home image"
            src={headerData?.img || "/images/optimized/homeman.webp"}
            width={800}
            height={800}
            preload
            sizes="(max-width: 1024px) 80vw, 38vw"
            className="
    w-auto
    sm:w-87.5
    lg:w-full
    h-auto
    object-contain
  "
          />
        </div>
      </div>
    </header>
  );
};
