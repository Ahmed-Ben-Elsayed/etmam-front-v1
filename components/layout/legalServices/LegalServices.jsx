"use client";

import React from "react";
import Image from "next/image";
import { ReusableLink } from "../../ui/ReusableLink";
import { useLocale, useTranslations } from "next-intl";

export const Services = ({ servicesData }) => {
  const t = useTranslations("home");
  const locale = useLocale();
  const services = servicesData;

  return (
    <section className="relative my-20  overflow-hidden">
      {/* Background Ellipse */}
      <Image
        src="/images/Ellipse154.png"
        alt="ellipse"
        width={120}
        height={100}
        className="absolute h-auto w-auto top-20 left-0  -translate-y-1/4 opacity-40 pointer-events-none"
      />

      <h2 className="text-center w-full lg:w-[70%] leading-[40px] mx-auto text-xl lg:text-2xl font-bold text-black">
        {t("legal.headerDescription")}
      </h2>

      <div className="grid grid-cols-1 mx-auto w-[85%] md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
        {services.filter((e)=>e.isPublished).map((service, index) => (
          <div
            key={index}
            className="
              group
              relative
              rounded-2xl
              border
              border-gray-200
              bg-white
              p-6
              pt-10
              text-center
              transition-all
              duration-300
              hover:bg-[#11613A]
              hover:border-[#11613A]
              hover:shadow-xl
              mt-5
            "
          >
            <img
              src={service.img}
              alt={locale === "ar" ? service.titleAr : service.titleEn}
              className={`
                max-w-22 h-auto p-2 mx-auto rounded absolute group-hover:bg-[white] -top-[-0px]  ${locale === "ar" ? "start-1/2" : "end-1/2"}      !translate-x-1/2 -translate-y-1/2
              `}
            />

            <h2 className="text-lg font-bold text-black group-hover:text-white transition-colors duration-300">
              {locale === "ar" ? service.titleAr : service.titleEn}{" "}
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#555555] group-hover:text-white transition-colors duration-300">
              {locale === "ar" ? service.descAr : service.descEn}{" "}
            </p>

            <ReusableLink
              href={`/Premium-Residency/${service?.slug}`}
              title={t("legal.cardButton")}
              className="bg-[#11613A] group-hover:!bg-white group-hover:!text-[#11613A] w-fit mx-auto mt-5 !rounded-md"
            />
          </div>
        ))}
      </div>
    </section>
  );
};
