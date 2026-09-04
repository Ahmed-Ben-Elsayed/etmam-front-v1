import Image from "next/image";
import React from "react";
import { useLocale, useTranslations } from "next-intl";

export const Desc = ({ features }) => {
  const t = useTranslations("home");
  const locale = useLocale();
  const cards = features.map((item, index) => ({
    title: locale === "ar" ? item.titleAr : item.titleEn,
    subtitle:locale === "ar" ? item.descAr : item.descEn,
    color: "from-[#0F3A12] to-[#255C2E]",
    bg: "bg-[#e7f3e8]",
    icon: item?.icon,
  }));

  return (
    <section className="relative my-16 w-[85%] mx-auto">
      <Image
        src="/images/Ellipse154.png"
        alt="ellipse"
        width={120}
        height={100}
        className="absolute h-auto w-auto top-20 -end-[8.5%] -translate-y-1/4 opacity-40 pointer-events-none"
      />

      <div className="text-center mx-auto max-w-3xl">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#111827]">
          {t("service.desc.title")}
        </h2>
        <p className="mt-4 text-[#4B5563] text-center text-base sm:text-lg leading-8">
          {t("service.desc.paragraph")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`relative overflow-hidden flex flex-col justify-center items-center rounded-[24px] ${card.bg} p-8 min-h-[220px] transition-all duration-300 hover:-translate-y-1`}
          >
            <div
              className={`mb-6 inline-flex h-16 w-16 p-3 items-center justify-center rounded-full bg-gradient-to-br ${card.color} text-white text-2xl shadow-lg`}
            >
              <Image
                src={card.icon}
                alt="image service"
                width={100}
                height={100}
                className="w-auto h-auto"
              />
            </div>
            <h3 className="text-[24px] font-semibold text-[#1F2937] mt-2">
              {card.title}
            </h3>

            <p className="mt-4 text-center text-[#6B7280] leading-8 text-[16px] max-w-[250px]">
              {card.subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
