import Image from "next/image";
import React from "react";
import { ReusableLink } from "../../ui/ReusableLink";
import { useLocale, useTranslations } from "next-intl";

export const About = ({ aboutData }) => {
  const t = useTranslations("home");
  const locale = useLocale();
  return (
    <section
      className="
        relative
        pt-24
        mx-auto
        w-[85%]
        overflow-hidden
      "
    >
      {/* Waves */}
      <Image
        src="/images/waves.png"
        alt="wave"
        width={100}
        height={10}
        className="
          absolute
          top-20
          start-0
          w-30
          h-auto
        "
      />

      <div
        className="
          flex
          flex-col-reverse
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
                w-fit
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
            {locale === "ar"
              ? aboutData?.titleAr
              : aboutData?.titleEn || t("about.mainTitle")}
          </h3>

          {/* Description */}
          <p
            className="
              text-[#666]
              text-[17px]
              leading-[35px]
            "
          >
            {locale === "ar"
              ? aboutData?.descAr
              : aboutData?.descEn || t("about.description")}
          </p>

          {/* Features */}
          <div className="flex flex-col gap-6 mt-2">
            {aboutData?.features?.map((feature, index) => (
              <div key={index} className="flex items-start gap-4">
                <div
                  className="
                  min-w-[50px]
                  h-[50px]
                  rounded-full
                  border
                  border-[#11613A]
                  flex
                  items-center
                  justify-center
                  text-[#11613A]
                  font-bold
                "
                >
                  <Image
                    src={
                      feature?.icon ||
                      "/images/fluent-emoji-high-contrast_handshake.svg"
                    }
                    alt="Handshake"
                    width={24}
                    height={24}
                    unoptimized
                    style={{ width: "20px", height: "auto" }}
                  />
                </div>

                <div>
                  <h4 className="text-xl font-bold text-[#1B1B1B]">
                    {locale === "ar"
                      ? feature?.titleAr
                      : feature?.titleEn || t("about.visionTitle")}
                  </h4>

                  <p className="text-[#000000B8] mt-2 leading-[30px]">
                    {locale === "ar"
                      ? feature?.descAr
                      : feature?.descEn || t("about.visionDesc")}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <ReusableLink
            href={"/about"}
            title={t("about.buttonViewMore")}
            className="w-fit mx-auto md:mx-0  mt-2 border-[#11613A] bg-[#11613A] text-[16px] !rounded "
          />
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
          <div className="relative w-[475px] h-[554px]">
            {/* Main Image */}
            <Image
              src="/images/optimized/about-primary.webp"
              alt="About Us"
              width={760}
              height={764}
              sizes="300px"
              className="
                absolute
                top-0
                end-0
                object-cover
                w-75
                h-auto
                shadow-lg
              "
            />

            {/* Secondary Image */}
            <Image
              src="/images/optimized/about-secondary.webp"
              alt="About Us"
              width={760}
              height={837}
              sizes="300px"
              className="
                absolute
                md:bottom-13
                -bottom-10
                start-0
                object-cover
                w-75
                h-auto
              "
            />

            {/* Counter */}
            <div
              className="
                absolute
                md:bottom-36
                md:end-29
                -bottom-7
                end-4
                bg-[#11613A]
                text-white
                px-4
                py-4
                z-20
                shadow-xl
                border-b-7
                border-[#90C054]
              "
            >
              <h3 className="text-5xl text-center font-extrabold">{aboutData?.numOfSuccess}</h3>

              <p className="text-xl font-semibold mt-2">
                {t("aboutPage.successSection.title")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
