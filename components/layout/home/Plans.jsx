"use client";

import Image from "next/image";
import React, { useState } from "react";
import { ReusableLink } from "../../ui/ReusableLink";
import { useLocale, useTranslations } from "next-intl";
import Slider from "react-slick";
import { Link } from "@/i18n/navigation";

export const Plans = ({ Plans }) => {
  const t = useTranslations("home");
  const locale = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);

  const plansData = Plans.map((plan) => ({
    id: plan.id,
    badge:locale==="ar" ? plan.tagAr : plan.tagEn || t(`plans.cards.${plan.id}.badge`),
    price: activeIndex===0 ?  plan?.monthlyprice : plan?.yearlyprice,
    features: plan.features,
    descAr: plan.descAr,
    descEn: plan.descEn,
  }));

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    rtl: true,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },

      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section
      className="
        relative
        mx-auto
        w-[85%]
        md:w-[85%]
        overflow-hidden
      "
    >
      {/* dots */}
      <Image
        src="/images/Vector (4).png"
        alt="dot"
        width={50}
        height={40}
        className="
          absolute
          top-5
          md:start-2
          opacity-80
          object-contain
        "
      />

      <div
        className="
          flex
          flex-col
          lg:flex-row
          gap-10
          mt-35
          justify-center
          items-start
        "
      >
        {/* Right */}
        <div
          className="
            plan-right
            w-full
            lg:w-[50%]
            flex
            text-start
            justify-center
            items-start
            flex-col
            gap-4
            mt-2
          "
        >
          <h2
            className="
              text-3xl
              lg:text-4xl
              font-semibold
              leading-[60px]
            "
          >
            {t("plans.heading")}
          </h2>

          <p
            className="
              text-[#000000B8]
              leading-[32px]
              text-[16px]
              md:w-[70%]
            "
          >
            {t("plans.description")}
          </p>

          <ReusableLink
            href={"/packages"}
            title={t("plans.viewPlans")}
            className="
              w-fit
              mt-2
              border-[#11613A]
              bg-[#11613A]
              text-[16px]
              !rounded-xl
              px-6
              py-3
            "
          />
        </div>

        {/* Slider */}
        <div className="planslid w-full  lg:w-[55%]">
          {/* Pricing Tabs */}
          <div className="flex justify-center mb-6">
            <div className="flex gap-4 bg-[#F5F5F5] p-1 rounded-lg">
              <button
                onClick={() => setActiveIndex(0)}
                className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 ${
                  activeIndex === 0
                    ? "bg-[#11613A] text-white"
                    : "bg-transparent text-[#7B8794] hover:text-[#11613A]"
                }`}
              >
                {t("plans.monthly") || "الشهري"}
              </button>
              <button
                onClick={() => setActiveIndex(1)}
                className={`px-6 py-2 rounded-md font-semibold transition-all duration-300 ${
                  activeIndex === 1
                    ? "bg-[#11613A] text-white"
                    : "bg-transparent text-[#7B8794] hover:text-[#11613A]"
                }`}
              >
                {t("plans.yearly") || "السنوي"}
              </button>
            </div>
          </div>

          <Slider {...settings}>
            {plansData.map((plan) => (
              <div
                key={plan.id}
                className="lg:px-3 px-1 md:py-5"
              >
                <div
                  className="
                    bg-white
                    w-[100%]
                    rounded-lg
                    border
                    border-[#ECECEC]
                    p-3
                    pb-4
                    md:min-h-[320px]
                    transition-all
                    duration-300
                    hover:-translate-y-2
                    relative
                  "
                >
                  <span
                    className="
                      bg-[#FDECF3]
                      text-[#D56B97]
                      text-[12px]
                      font-semibold
                      px-3
                      py-1
                      rounded-full
                        absolute
                        end-2
                        top-2
                    "
                  >
                    {plan.badge}
                  </span>

                  <div className="mt-5 text-center">
                    <div
                      className={`
                      flex
                      ${locale === "ar" ? "justify-end" : "justify-start"}
                      items-end
                      gap-1
                    `}
                    >
                      <h3
                        className="
                          text-5xl
                          font-bold
                          text-[#173728]
                        "
                      >
                        {plan.price}
                      </h3>

                      <span className="pb-2 text-[#8A8A8A]">
                        {t(`plans.cards.${plan.id}.period`)}
                      </span>
                    </div>

                    <p
                      className={`
                        mt-5
                        text-[#7B8794]
                        text-[15px]
                        leading-[30px]
                        ${locale === "en" ? "text-start" : "text-end"}
                        `}
                    >
                      { locale==="ar" ? plan?.descAr : plan?.descEn  || t(`plans.cards.${plan.id}.description`)}
                    </p>
                  </div>

                  <ul className="mt-7 flex flex-col gap-4">
                    {plan.features.map((feature, index) => (
                      <li
                        key={index}
                        className={`
                          flex
                          ${locale === "ar" ? "flex-row-reverse " : "justify-start flex-row"}
                          
                          items-center
                          gap-3
                          text-[#5F6B76]
                          text-[15px]
                          `}
                      >
                        <Image
                          src={"/images/CheckMark.png"}
                          alt="Check Mark"
                          width={20}
                          height={20}
                          style={{ width: "15px", height: "auto" }}
                        />

                        <span>
                          {locale === "ar" ? feature?.titleAr : feature?.titleEn || t(`plans.features.${feature.id}`)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};
