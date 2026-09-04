"use client";
import Image from "next/image";
import React from "react";
import Slider from "react-slick";

export const Parteners = ({partners}) => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    rtl: true,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 1,
        },
      },

      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section  className="mt-25 mb-15 mx-auto w-[100%]">
      <Slider {...settings}>
        {partners?.map((partener) => (
          <div key={partener.id}>
            <div className="flex gap-3 items-center justify-center">
              <img
                alt={`partner-${partener.id}`}
                src={partener.img}
                className="object-contain h-auto w-30"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};
