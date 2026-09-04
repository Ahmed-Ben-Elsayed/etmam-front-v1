"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

const stats = [
  { value: 200, suffix: "+" },
  { value: 50, suffix: "+" },
  { value: 200, suffix: "+" },
];

const formatCount = (value, suffix) => {
  return `${value}${suffix}`;
};

const easeOutQuad = (t) => 1 - (1 - t) * (1 - t);

export const Ads = ({ adsData }) => {
  const t = useTranslations("home");
  const sectionRef = useRef(null);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const locale = useLocale();
  const targets = useMemo(() => stats.map((item) => item.value), []);

  useEffect(() => {
    if (!sectionRef.current || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 1400;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = Math.min(currentTime - startTime, duration);
      const progress = easeOutQuad(elapsed / duration);

      setCounts(targets.map((target) => Math.ceil(target * progress)));

      if (elapsed < duration) {
        requestAnimationFrame(animate);
      } else {
        setCounts(targets);
      }
    };

    requestAnimationFrame(animate);
  }, [hasAnimated, targets]);

  return (
    <section ref={sectionRef} className="Ads py-30 mb-20">
      <div className="container mx-auto text-center">
        <h2 className="text-white text-4xl font-bold mb-4">
          {locale === "ar" ? adsData?.titleAr : adsData?.titleEn}
        </h2>

        <p className="text-white text-lg max-w-3xl mx-auto mb-12">
          {locale === "ar" ? adsData?.descAr : adsData?.descEn}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {adsData?.features?.map((item, index) => (
            <div key={index} className="space-y-3">
              <h3 className="text-5xl font-bold text-white mb-2">
                {formatCount(item?.count, "+")}
              </h3>
              <p className="text-white text-lg">
                {locale === "ar" ? item?.titleAr : item?.titleEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
