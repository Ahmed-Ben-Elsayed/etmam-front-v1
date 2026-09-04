"use client";

import { useLocale } from "next-intl";

export default function Loading() {
  const locale = useLocale();
  const isArabic = locale === "ar";

  return (
    <main
      className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-[#f8fbf9] px-4 pt-28"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="absolute -right-16 top-20 h-56 w-56 rounded-full bg-[#11613A]/5 blur-3xl" />
      <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#d6a844]/10 blur-3xl" />

      <div className="relative flex w-full max-w-sm flex-col items-center rounded-[28px] border border-[#11613A]/10 bg-white px-8 py-10 text-center shadow-[0_18px_50px_rgba(17,97,58,0.10)]">
        <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#11613A]/10">
          <span
            className="absolute h-16 w-16 animate-spin rounded-full border-[3px] border-[#11613A]/15 border-t-[#11613A]"
            aria-hidden="true"
          />
          <span className="h-3 w-3 rounded-full bg-[#11613A]" aria-hidden="true" />
        </div>

        <p className="text-base font-bold text-[#11613A]">
          {isArabic ? "جارٍ تحميل الصفحة" : "Loading your page"}
        </p>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          {isArabic
            ? "لحظات قليلة، يتم تجهيز المحتوى لك الآن."
            : "Just a moment while we prepare the content for you."}
        </p>

        <span className="mt-6 h-1.5 w-28 overflow-hidden rounded-full bg-[#11613A]/10" aria-hidden="true">
          <span className="block h-full w-1/2 animate-pulse rounded-full bg-[#11613A]" />
        </span>
      </div>
    </main>
  );
}
