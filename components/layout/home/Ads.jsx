"use client";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { formatNumber } from "../../../services/formatNumber";

export const Ads = ({ ads }) => {
  const t = useTranslations("home");
  const [counters, setCounters] = useState({});
  const [hasStarted, setHasStarted] = useState(false);
  const sectionRef = useRef(null);
  const locale = useLocale();
  const adsData = ads?.features;

  // Initialize counters
  useEffect(() => {
    if (!adsData?.length) return;

    const initialCounters = {};

    adsData.forEach((item) => {
      initialCounters[item.id] = 0;
    });

    setCounters(initialCounters);
  }, [adsData]);

  // Intersection Observer to detect when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
          }
        });
      },
      { threshold: 0.3 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [hasStarted]);

  // Animate counters
  useEffect(() => {
    if (!hasStarted) return;

    const intervals = [];

    adsData?.forEach((item) => {
      const target = item.count;
      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = target / steps;
      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep++;
        const newValue = Math.min(Math.floor(increment * currentStep), target);

        setCounters((prev) => ({
          ...prev,
          [item.id]: newValue,
        }));

        if (currentStep >= steps) {
          clearInterval(interval);
        }
      }, duration / steps);

      intervals.push(interval);
    });

    return () => {
      intervals.forEach((interval) => clearInterval(interval));
    };
  }, [hasStarted, adsData]);

  return (
    <section
      ref={sectionRef}
      className="ads h-[70vh] my-24 flex justify-center relative items-center overflow-visible"
    >
      <Image
        src={"/images/Ellipse.png"}
        alt="ellipse"
        width={100}
        height={100}
        className="end-26 -top-21 w-60 h-auto absolute"
      />

      <div className="text-center">
        <h2 className="text-white font-bold text-4xl leading-[60px]">
          {locale === "ar" ? ads?.titleAr : ads?.titleEn || t("ads.heading")}
        </h2>
      </div>

      {/* Bottom Stats Card */}
      <div className="absolute md:-bottom-19 -bottom-45 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl">
        <div className="bg-gradient-to-r from-[#90C054] to-[#11613A]   rounded-[30px] px-8 py-10 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
            {adsData?.map((item, index) => (
              <div
                key={item.id}
                className={`${
                  index !== adsData.length - 1
                    ? "md:border-e border-white/30"
                    : ""
                }`}
              >
                <h3 className="text-5xl font-bold mb-2">
                  +{formatNumber(counters[item.id] || 0, 1)}
                </h3>

                <p className="text-sm text-white/90">
                  {locale === "ar" ? item?.titleAr : item?.titleEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
