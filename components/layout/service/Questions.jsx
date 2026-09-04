"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";

export const Questions = ({Questions}) => {
  const t = useTranslations("home");
  const locale = useLocale();
  const faqData = Questions.map((q,i)=>(
    {
      question: locale==="ar" ? q.QuestionAr : q.QuestionEn ,
      answer: locale==="ar" ? q.answerAr : q.answerEn ,
    }
  ))


  const [active, setActive] = useState(null);
  const contentRefs = useRef([]);

  useEffect(() => {
    // ensure refs array length matches faqData
    contentRefs.current = contentRefs.current.slice(0, faqData.length);
  }, []);

  return (
    <section className="w-[85%] mx-auto py-20">
      <h2 className="text-center text-[36px] font-bold text-[#1F2937] mb-16">
        {t("service.questions.heading")}
      </h2>
      <div className="grid grid-cols-1 justify-between lg:grid-cols-2 gap-16 items-center">
        {/* Illustration */}
        <div className="flex justify-center">
          <div className="relative ">
            <Image
              width={500}
              height={500}
              src="/images/ques.png"
              alt="FAQ"
              className="object-contain"
            />
          </div>
        </div>
        {/* Questions */}
        <div className="space-y-5">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-lg
                shadow-md
                overflow-hidden
              "
            >
              <button
                onClick={() => setActive(active === index ? null : index)}
                className="
                  w-full
                  flex flex-row
                  items-center
                  justify-between
                  px-6
                  py-5
                  text-right
                  cursor-pointer
                "
              >
                <span className="text-[#4A8D54] text-[18px]">
                  {item.question}
                </span>

                <div
                  className={`
                    w-8
                    h-8
                    rounded-full
                    text-[#1B1139]
                    flex
                    items-center
                    justify-center
                    text-2xl
                    shrink-0
                    transform
                    transition-transform
                    duration-300
                  `}
                >
                  <span
                    className={`${active === index ? "rotate-45 " : "rotate-0"} hover:text-md transition-transform duration-300`}
                  >
                    +
                  </span>
                </div>
              </button>

              <div
                ref={(el) => (contentRefs.current[index] = el)}
                className={`px-6 pb-0 text-[#6B7280] leading-8 overflow-hidden transition-all duration-300`}
                style={{
                  maxHeight:
                    active === index
                      ? `${contentRefs.current[index]?.scrollHeight || 0}px`
                      : "0px",
                  opacity: active === index ? 1 : 0,
                  paddingBottom: active === index ? undefined : 0,
                }}
              >
                <div className="py-2">{item.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
