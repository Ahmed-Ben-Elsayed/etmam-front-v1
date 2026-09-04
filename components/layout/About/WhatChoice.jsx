"use client";

import Image from "next/image";
import React from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Building2,
  MessageCircle,
  FileText,
  Handshake,
} from "lucide-react";

export const WhatChoice = ({ WhatChoice }) => {
  const t = useTranslations("home");
  const locale = useLocale();
  const features = WhatChoice?.features?.map((item, index) => (
    {
      id: item?.id,
      title: locale === "ar" ? item?.titleAr : item?.titleEn,
      desc: locale === "ar" ? item?.descAr : item?.descEn,
      icon: item?.icon ,
    }
  ))
  return (
    <section className="relative mx-auto w-[85%] py-10">
      <Image
        src="/images/waves.png"
        alt="wave"
        width={100}
        height={100}
        className="absolute top-11 right-0 w-40 h-auto hidden md:block"
      />

      <div className="flex flex-col items-center text-center">
        <Image
          src="/images/window.png"
          alt="window"
          width={50}
          height={50}
          className="w-20 h-auto "
        />

        <h2 className="text-2xl mt-5 font-semibold text-[#11613A] lg:text-4xl">
          {t("whatChoice.title")}
        </h2>

        <p className="relative text-[#8C8C8C] mt-5 text-lg lg:text-xl">
          {t("whatChoice.subtitle")}

          <span className="absolute left-1/2 -translate-x-1/2 -bottom-5 w-16 h-[3px] rounded-full bg-gradient-to-r from-[#90C054] to-[#11613A]" />
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
        {features?.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="
                group
                bg-white
                border
                border-gray-200
                rounded-[40px]
                rounded-br-none
                p-8
                min-h-[260px]
                flex
                flex-col
                items-center
                justify-center
                text-center
                transition-all
                duration-500
                hover:bg-gradient-to-b
                hover:from-[#1B8036]
                hover:to-[#11613A]
                hover:shadow-xl
                cursor-pointer
              "
            >
              <img src={Icon} alt={locale==="ar" ?  item?.titleAr : item?.titleEn}  className="w-20 my-2"/>

              <h3
                className="
                  text-lg
                  font-bold
                  text-[#11613A]
                  transition-all
                  duration-500
                  group-hover:text-white
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  mt-4
                  leading-7
                  text-[#8C8C8C]
                  transition-all
                  duration-500
                  group-hover:text-white
                "
              >
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};