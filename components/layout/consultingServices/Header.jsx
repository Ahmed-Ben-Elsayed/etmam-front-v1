"use client";
import React from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Navbar } from "../home/Navbar";
import { ReusableLink } from "../../ui/ReusableLink";

export const Header = ({headerData}) => {
  const t = useTranslations("home");
const locale = useLocale();
  return (
    <section
      className="w-full legalservices  min-h-screen flex flex-col items-center text-center overflow-hidden"
    >

      <div
        className="flex flex-col-reverse lg:flex-row justify-center items-center w-[85%] mx-auto flex-1 gap-10 py-10"
      >
        {/* Left Content */}
        <div
          className="header-right  relative ps-8 text-start w-full lg:w-[90%] text-white flex flex-col gap-1 justify-center items-start"
        >
          <span className="w-2 h-full absolute bg-white start-0 top-2.5 rounded"></span>
          <h1
            className="leading-11.25 lg:leading-17.5 text-2xl lg:text-4xl font-bold"
          >
              {locale==="ar" ? headerData?.titleAr :  headerData?.titleEn || t("consulting.headerTitle")}
            </h1>

          <p
            className="text-[17px] lg:text-[18px] leading-7.5 font-normal text-gray-200"
          >
            {locale==="ar" ? headerData?.descAr :  headerData?.descEn || t("consulting.headerDescription")}
          </p>
        </div>
      </div>
    </section>
  );
};
