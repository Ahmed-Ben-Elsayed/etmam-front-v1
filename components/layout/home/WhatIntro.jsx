"use client";
import Image from "next/image";
import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Slider from "react-slick";

const Arrow = ({ className, onClick }) => {
  const isPrev = className?.includes("slick-prev");

  return (
    <button
      onClick={onClick}
      className={`
    group
    !flex !items-center !justify-center
    !w-14 !h-14
    !rounded-full
    !bg-white
    hover:!bg-[#11613A]
    transition-all duration-300
    shadow-lg
    border border-[#EAEAEA]
    absolute top-1/2 -translate-y-1/2
    cursor-pointer
    z-50
    !hidden
    md:!flex
${isPrev ? "!-right-25" : "!-left-25"}  `}
    >
      {isPrev ? (
        <IoIosArrowForward className="text-3xl text-[#11613A] group-hover:text-white transition-all duration-300" />
      ) : (
        <IoIosArrowBack className="text-3xl text-[#11613A] group-hover:text-white transition-all duration-300" />
      )}
    </button>
  );
};

const sliderSettings = {
  dots: true,
  dotsClass: "slick-dots custom-dots",
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  nextArrow: <Arrow />,
  prevArrow: <Arrow />,
  autoplay: true,
  autoplaySpeed: 3000,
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
        slidesToShow: 1,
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

export const WhatIntro = ({ Services }) => {
  const locale = useLocale();
  const introData =  Services?.map((service, index) => (
    {
      id: service?.id,
      bg: service?.img,
      icon: service?.icon,
      title: locale==="ar" ? service.titleAr : service.titleEn,
      description: locale==="ar" ? service.descAr : service.descEn,
    }
  ))
  const t = useTranslations("home");
  return (
    <section
      className="
          relative
          pt-24
          mx-auto
          w-[85%]
          py-10
          !mt-30
          md:mt-0
        "
    >
      {/* Waves */}
      <Image
        src="/images/waves.png"
        alt="wave"
        width={100}
        height={100}
        className="
            absolute
            top-24
            right-0
            w-35
            h-auto
            md:opacity-100 opacity-0
          "
      />
      <div className="content flex flex-col items-center text-center ">
        <Image
          src="/images/window.png"
          alt="wave"
          width={50}
          height={50}
          className="
            w-30
            h-auto
            
          "
        />
        <h2 className="text-2xl mt-5 font-semibold leading-tight text-[#11613A] lg:text-4xl">
          {t("whatIntro.heading")}
        </h2>
        <p className="relative w-full leading-[30px] mx-auto text-[#8C8C8C] mt-5 text-lg leading-relaxed lg:text-xl text-center">
          {t("whatIntro.description")} <br />
          {t("whatIntro.descriptionContinue")}
          <span
            className="
        absolute
        left-1/2
        -translate-x-1/2
        -bottom-5
        w-16
        h-[3px]
        rounded-full
        bg-gradient-to-r from-[#90C054] to-[#11613A]
      "
          />
        </p>
      </div>

      <div className="mt-10  w-[100%] md:w-[85%]   mx-auto whatintro-slider">
        <Slider {...sliderSettings}>
          {introData.map((item) => (
            <div key={item.id} className="px-3 py-10">
              <div className="relative overflow-hidden rounded-[30px] shadow bg-white ">
                {/* Background Image */}
                <div className="relative h-[250px] w-full overflow-hidden">
                  <Image
                    src={item.bg || "/images/blog.jpg"}
                    alt={item.title || "service"}
                    fill
                    sizes="(max-width: 768px) 85vw, 70vw"
                    className="object-cover"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-[#11613A]/70 to-[#0B3D24]/90" />
                </div>

                {/* Floating Icon */}
                <div
                  className="
              absolute
              left-1/2
              top-[220px]
              -translate-x-1/2
              -translate-y-1/2
              w-28
              h-28
              rounded-full
              bg-[#F0F0F0]
              flex
              items-center
              justify-center
              shadow-lg
            "
                >
                  <Image
                    src={item.icon}
                    alt="icon"
                    width={45}
                    height={45}
                    className="w-11 h-11 object-contain"
                  />
                </div>

                {/* Content */}
                <div className="pt-20 pb-10 px-8 text-center">
                  <h3 className="text-3xl font-bold text-[#111] mb-5">
                    {item.title}
                  </h3>

                  <p className="text-[#5C5C5C] text-lg leading-9 max-w-[500px] mx-auto">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
      <Image
        src="/images/Ellipse.png"
        alt="ellibse"
        width={100}
        height={100}
        className="
         absolute
         bottom-2
         -end-[8%]  
         w-100
         h-auto
       "
      />
    </section>
  );
};
