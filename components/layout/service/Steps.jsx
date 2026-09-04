import Image from "next/image";
import React from "react";
import { useTranslations } from "next-intl";

const steps = [
  {
    key: "step1",
    icon: "/images/iconamoon_search-light.png",
    bg: "bg-[#3B82F6]",
  },
  {
    key: "step2",
    icon: "/images/solar_folder-broken.png",
    bg: "bg-[#16A34A]",
  },
  {
    key: "step3",
    icon: "/images/wpf_checkmark.png",
    bg: "bg-[#9BCB4A]",
  },
];

export const Steps = () => {
  const t = useTranslations("home");
  return (
    <section className="w-[100%] mx-auto bg-[#E5E7EB]/30 py-20">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-[36px] font-bold text-[#1F2937]">{t("howRequest.heading")}</h2>

        <p className="mt-3 text-[#6B7280] text-[16px]">{t("howRequest.tagline")}</p>
      </div>

      {/* Steps */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center"
          >
            <div
              className={`w-[72px] h-[72px] rounded-full ${step.bg} flex items-center justify-center shadow-lg`}
            >
              <Image
                src={step.icon}
                alt={t(`howRequest.${step.key}.title`)}
                width={34}
                height={34}
                className="w-auto h-auto"
              />
            </div>

            <h3 className="mt-5 text-[22px] font-bold text-[#1F2937]">{t(`howRequest.${step.key}.title`)}</h3>

            <p className="mt-3 text-[#6B7280] leading-7 text-[15px] max-w-[220px]">{t(`howRequest.${step.key}.description`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
};