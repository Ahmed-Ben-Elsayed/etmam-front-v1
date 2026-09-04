import Image from "next/image";
import React from "react";
import { useTranslations } from "next-intl";



export const Pricing = ({price , time}) => {
  const t = useTranslations("home");

  const pricingData = [
    { titleKey:price, icon: "/images/Vector.png", bg: "bg-[#16A34A]" },
    { titleKey: time, icon: "/images/mingcute_time-line.png", bg: "bg-[#9BCB4A]" },
  ];

  return (
    <section className="relative w-[85%] !mx-auto py-20 ">
  <Image
        src="/images/Ellipse154.png"
        alt="ellipse"
        width={120}
        height={100}
        className="absolute h-auto w-auto bottom-0 rotate-180 -start-[8.5%] -translate-y-1/4 opacity-40 pointer-events-none"
      />

      {/* Title */}
      <div className="text-center">
        <h2 className="text-[36px] font-bold text-[#1F2937]">{t("service.pricing.heading")}</h2>
      </div>

      {/* Cards */}
      <div className="mt-14 flex flex-col md:flex-row justify-center gap-8">
        {pricingData.map((item, index) => (
          <div
            key={index}
            className="
              bg-white
              w-full
              md:w-[340px]
              min-h-[140px]
              rounded-[14px]
              shadow-[0_8px_20px_rgba(0,0,0,0.08)]
              flex
              flex-col
              items-center
              justify-center
              px-6
              py-8
              text-center
            "
          >
            <div
              className={`
                w-[48px]
                h-[48px]
                rounded-full
                ${item.bg}
                flex
                items-center
                justify-center
                mb-5
              `}
            >
              <Image
                src={item.icon}
                alt=""
                width={22}
                height={22}
                className="w-auto h-auto"
              />
            </div>

            <p className="text-[18px] md:text-[20px] leading-9 text-[#1F2937] whitespace-pre-line">
              {item.titleKey}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
