import Image from "next/image";
import React from "react";
import { useLocale, useTranslations } from "next-intl";

export const Requirements = ({Requirements}) => {
  const t = useTranslations("home");
  const requirements = Requirements;
 const  locale = useLocale();
  return (
    <section className="w-[85%] mx-auto py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           {/* Content */}
        <div className="order-1 lg:order-1 text-center lg:text-start">
          <h2
            className="
              text-3xl
              md:text-3xl
              font-bold
              text-[#1F2937]
              mb-8
            "
          >
            {t("service.requirements.title")}
          </h2>

          <ul className="space-y-5">
            {requirements.map(( item , index) => (
              <li
                key={index}
                className="
                  flex
                  items-start
                  justify-center
                  lg:justify-start
                  gap-3
                  text-[#374151]
                  text-xl
                  md:text-2xl
                  leading-relaxed
            
                "
              >
                <span className="text-black font-bold  !rounded-full w-2 h-2 bg-[#000000CF] mt-4.5 "></span>
                <span>{locale ==="ar" ? item.lineAr : item.lineEn }</span>
              </li>
            ))}
          </ul>
        </div>
        {/* Image */}
        <div className="order-2 lg:order-2">
          <Image
            src="/images/mens.png"
            alt="requirements"
            width={600}
            height={400}
            className="
              w-full
              max-w-[520px]
              h-auto
              rounded-[18px]
              shadow-lg
            "
          />
        </div>

     

      </div>
    </section>
  );
};