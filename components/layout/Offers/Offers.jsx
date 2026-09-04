"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";

export const Offers = ({ offersData }) => {
  const t = useTranslations("offers");
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const offers = offersData || [];
  const visibleOffers = offers.filter((offer) => offer?.slug);

  return (
    <section dir={dir} className="bg-[#f7f8f5] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-[90%] max-w-7xl lg:w-[85%]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleOffers.map((offer) => (
            <article
              key={offer.id}
              className="group overflow-hidden rounded-[22px] border border-[#e5e7eb] bg-white shadow-[0_6px_18px_rgba(17,24,39,0.05)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(17,24,39,0.12)]"
            >
              <Link
                href={`/${locale}/offers/${offer.slug}`}
                prefetch={true}
                className="flex h-full flex-col"
              >
                <div className="relative h-[260px] w-full overflow-hidden sm:h-[290px] lg:h-[320px]">
                  <Image
                    src={offer.img}
                    alt={locale === "ar" ? offer.titleAr : offer.titleEn}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col px-4 py-4 sm:px-5 sm:py-5">
                  <h3 className="text-[15px] font-bold leading-7 text-[#111827] sm:text-base">
                    {locale === "ar" ? offer.titleAr : offer.titleEn}
                  </h3>

                  <p className="mt-1 text-sm leading-7 text-[#6b7280]">
                    {locale === "ar" ? offer.descAr.slice(0,80) + "..." : offer.descEn.slice(0,80) + "..."}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#eef0ea] pt-4">
                    <span className="text-xs font-semibold text-[#11613A]">
                      {t("detail.viewButton")}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#e9f3ec] text-[#11613A] transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
