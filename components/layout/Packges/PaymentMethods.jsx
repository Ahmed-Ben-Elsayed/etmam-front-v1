"use client";

import React from "react";
import Image from "next/image";
import Slider from "react-slick";
import { useLocale, useTranslations } from "next-intl";

const sliderBaseSettings = {
  dots: false,
  infinite: true,
  speed: 700,
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 2400,
  pauseOnHover: false,
  swipeToSlide: true,
  responsive: [
    {
      breakpoint: 1280,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

export const PaymentMethods = ({ partenersData }) => {
  const baseMethods =
    partenersData.map((p) => ({ id: p.id, src: p.img, alt: "partener" })) || [];

  const topRowMethods = baseMethods.slice(0, 5);
  const bottomRowMethods = baseMethods.slice(5);
  const t = useTranslations("packages");
  const locale = useLocale();

  const topRowSettings = {
    ...sliderBaseSettings,
    rtl: locale === "ar",
  };

  const bottomRowSettings = {
    ...sliderBaseSettings,
    slidesToShow: 3,
    rtl: locale !== "ar",
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20">
      <div className="pointer-events-none absolute right-[-72px] top-8 hidden h-36 w-36 rounded-full border-[28px] border-[#EEF2F7] lg:block" />

      <div className="mx-auto w-[85%]">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-bold leading-snug text-[#111827] sm:text-3xl lg:text-[34px]">
            {t("paymentMethods.title")}
          </h2>
        </div>

        <div className="payment-methods-slider mt-10 sm:mt-12 space-y-4">
          <Slider {...topRowSettings}>
            {topRowMethods.map((method) => (
              <div key={method.id} className="px-2 py-2">
                <div className="flex h-20 items-center justify-center px-4">
                  <Image
                    src={method.src}
                    alt={method.alt}
                    width={100}
                    height={100}
                    className="h-auto  w-20 object-contain"
                  />
                </div>
              </div>
            ))}
          </Slider>

          <Slider {...bottomRowSettings}>
            {bottomRowMethods.map((method) => (
              <div key={method.id} className="px-2 py-2">
                <div className="flex h-20 items-center justify-center px-4">
                  <Image
                    src={method.src}
                    alt={method.alt}
                    width={100}
                    height={100}
                    className="h-auto  w-20 object-contain"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};
