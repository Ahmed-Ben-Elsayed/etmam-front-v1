import Image from "next/image";
import React from "react";
import { useLocale, useTranslations } from "next-intl";

export const Sucess = ({ visionData }) => {
  const t = useTranslations("home");
   const locale = useLocale();
  return (
    <section className="relative mx-auto w-[85%] overflow-hidden py-10 lg:min-h-screen lg:py-15">
      <img
        src="/images/LDots.png"
        alt="dots"
        width={100}
        height={150}
        className="absolute  end-0 top-16 h-[150px]  w-[90px] opacity-0 lg:opacity-80"
      />

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-[780px] text-center">
          <h2 className="text-2xl font-bold leading-tight text-[#2B2B2B] lg:text-4xl">
            {t("aboutPage.successSection.title")}
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#8C8C8C] sm:text-base lg:text-lg">
            {t("aboutPage.successSection.description")}
          </p>
        </div>
      </div>
      <div className="content">
        <div className="view grid md:grid-cols-2 grid-cols-1 bg-gray-100  !rounded-4xl  relative mt-5">
          <div className="right  rounded-lg p-6 relative">
            <div className="relative w-[100%] text-start flex   mr-auto">
              <h2
                className="
                text-xl
                lg:text-2xl
                text-[#1B8036]
                text-start
                relative
              "
              >
                {t("aboutPage.successSection.visionTitle")}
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
            <h2 className="text-md font-bold leading-tight text-[#2B2B2B] lg:text-md mt-2">
              {locale==="ar" ? visionData?.visionTitleAr : visionData?.visionTitleEn}
            </h2>
            <p className="text-sm leading-8 text-[#000000B8] sm:text-base lg:text-md mt-2">
              {locale==="ar" ? visionData?.visionDescAr : visionData?.visionDescEn}
            </p>
          </div>
          <div className="relative overflow-hidden rounded-lg">
            <img
              src={visionData?.visionImg}
              alt="Men"
              width={400}
              height={400}
              className="w-full h-[100%] object-cover"
            />

            <div className="absolute rounded-4xl inset-0 bg-gradient-to-b from-[#90C054]/0 to-[#11613A]/50"></div>
          </div>
        </div>
        <div
          dir={locale === "en" ? "rtl" : "ltr"}
          className="view grid md:grid-cols-2 grid-cols-1 bg-gray-100  rounded-4xl  relative mt-5"
        >
          <div className="right   p-6 relative">
            <div className="relative w-[100%] text-start flex justify-end   mr-auto">
              <h2
                className="
                text-xl
                lg:text-2xl
                text-[#1B8036]
                text-end
                  relative
              "
              >
                { t("aboutPage.successSection.missionTitle")}
              <span
                className="
                absolute
                bottom-2
                -start-19
                md:-start-19
                w-16
                h-[3px]
                rounded-full
                bg-[#90C054]
              "
              />
              </h2>

            </div>
            <h2 className="text-md font-bold leading-tight text-end text-[#2B2B2B] lg:text-md mt-2">
              {locale==="ar" ? visionData?.missionTitleAr : visionData?.missionTitleEn}
            </h2>
            <p className="text-sm leading-8 text-[#000000B8] sm:text-base text-end lg:text-md mt-2">
              {locale==="ar" ? visionData?.missionDescAr : visionData?.missionDescEn}
            </p>
          </div>
          <div className="relative overflow-hidden rounded-4xl">
            <img
              src={visionData?.missionImg}
              alt="Men"
              width={400}
              height={400}
              className="w-full h-[100%] object-cover"
            />

            <div className="absolute !rounded-4xl inset-0 bg-gradient-to-b from-[#90C054]/0 to-[#11613A]/50"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
