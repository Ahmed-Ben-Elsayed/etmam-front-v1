"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import {
  BadgePercent,
  ChevronLeft,
  ChevronRight,
  MessageCircleMore,
} from "lucide-react";

export const OfferDetails = ({ offer }) => {
  const t = useTranslations("offers");
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  const title = locale === "ar" ? offer?.titleAr : offer?.titleEn;
  const description = locale === "ar" ? offer?.descAr : offer?.descEn;
  const contactTopic = title || offer?.slug || t("detail.fallbackTopic");
  const contactHref = `/${locale}/contact?topic=${encodeURIComponent(contactTopic)}`;
  const BackIcon = locale === "ar" ? ChevronRight : ChevronLeft;

  return (
    <section dir={dir} className="bg-[#f7f8f5] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-[90%] max-w-7xl lg:w-[85%]">
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_rgba(17,24,39,0.06)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eef2ea]">
              <Image
                src={offer?.img}
                alt={title || offer?.titleEn || offer?.titleAr || ""}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-4 !px-5 py-5 sm:px-6 sm:py-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e9f3ec] px-3 py-1 text-xs font-semibold text-[#11613A]">
                <BadgePercent size={14} />
                {t("detail.badge")}
              </span>

              <h1 className="text-2xl font-bold leading-9 text-[#111827] sm:text-3xl">
                {title}
              </h1>

              <p className="whitespace-pre-line text-sm leading-8 text-[#5f6d63] sm:text-[15px]">
                {description}
              </p>
            </div>
          </article>

          <aside className="space-y-5">
            <div className="rounded-[24px] border border-[#e5e7eb] bg-white p-5 shadow-[0_8px_24px_rgba(17,24,39,0.05)] sm:p-6">
              <h2 className="text-lg font-bold text-[#111827]">
                {t("detail.requestTitle")}
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#5f6d63]">
                {t("detail.requestDescription")}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={contactHref}
                  prefetch={true}
                  className="inline-flex items-center gap-2 rounded-full bg-[#11613A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0e5432]"
                >
                  <MessageCircleMore size={18} />
                  {t("detail.requestButton")}
                </Link>

                <Link
                  href={`/${locale}/offers`}
                  prefetch={true}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d6ded2] bg-white px-5 py-3 text-sm font-semibold text-[#1f2937] transition hover:border-[#b8c6b3] hover:bg-[#f8faf6]"
                >
                  <BackIcon size={18} />
                  {t("detail.backButton")}
                </Link>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#dde5d9] bg-[#fbfcf9] p-5">
              <p className="text-sm leading-7 text-[#5f6d63]">
                {t("detail.contactHint")}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
