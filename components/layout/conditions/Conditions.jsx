"use client";

import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import React from "react";
import { FaQuestionCircle } from "react-icons/fa";

export const Conditions = ({termsData}) => {
  const locale = useLocale();
  const t = useTranslations("conditions");
  return (
    <section className="py-20 mt-20 bg-white">
      <div className=" mx-auto w-[85%]">
        <div className=" relative hidden lg:block">
          <Image
            src="/images/waves.png"
            alt="wave"
            width={100}
            height={100}
            className="
                   absolute
                   -top-14
                   end-0
                   w-auto
                   h-auto
                 "
            loading="eager"
          />
            <Image
                  src="/images/Ellipse154.png"
                  alt="ellipse"
                  width={120}
                  height={100}
                  className={`absolute  h-auto w-auto top-0 ${locale ==="ar" && "rotate-180" }  -start-24 -translate-y-1/4 opacity-40 pointer-events-none`}
                />
        </div>
        <div className="flex justify-between items-start gap-8">
          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center justify-start gap-4 mb-6">
              <div className="w-1 h-16 bg-[#07484A] rounded-full"></div>

              <div className="text-start">
                <h2 className="text-4xl font-bold text-[#07484A] mb-2">
                  {t("title")}
                </h2>

                <p className="text-[#4F5665] leading-8">
                  {t("description")}
                </p>
              </div>
            </div>

            <div className="space-y-10 mt-12">
             {termsData?.map((section, index) => (
  <div key={section.id} className="text-start">
    <div className="mb-4 flex items-center justify-start gap-2">
      <span className="font-bold text-[#07484A]">
        {index + 1}
      </span>

      <div className="h-[19px] w-[2px] rounded-full bg-[#07484A]" />

      <h3 className="text-xl font-bold text-[#07484A]">
        {locale === "ar"
          ? section.titleAr
          : section.titleEn}
      </h3>
    </div>

    <ul className="space-y-2 leading-8">
      {section.items?.map((item) => (
        <li
          key={item.id}
          className="relative ps-3 text-[#4F5665]"
        >
          <span className="absolute start-0 top-4 h-[4px] w-[4px] rounded-full bg-[#4F5665]" />

          {locale === "ar"
            ? item.contentAr
            : item.contentEn}
        </li>
      ))}
    </ul>
  </div>
))}
            </div>

            <p className="mt-10 flex items-start gap-2 text-start font-bold text-red-500 text-sm leading-7">
              <FaQuestionCircle className="mt-2 w-5" />
              {t("note")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
