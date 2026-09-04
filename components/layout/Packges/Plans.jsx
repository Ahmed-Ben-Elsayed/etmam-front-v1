"use client";
import React, { useState } from "react";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import { ReusableLink } from "../../ui/ReusableLink";
import { useLocale, useTranslations } from "next-intl";

export const Plans = ({ plansData }) => {
  const t = useTranslations("packages");
  const locale = useLocale();

  const [billingType, setBillingType] = useState("monthly");

  return (
    <section className="relative w-[100%] mx-auto py-10">
      <Image
        src="/images/Ellipse154.png"
        alt="ellipse"
        width={120}
        height={100}
        className="absolute h-auto w-auto top-40 end-0 -translate-y-1/4 opacity-40 pointer-events-none"
      />

      <div className="w-[85%] mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">
            {t("plans.sectionTitle")}
          </h2>

          <p className="text-gray-500 text-lg">
            {t("plans.sectionDescription")}
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-10">
          <div className="flex items-center rounded-xl bg-[#F3F4F6] p-1">
            <button
              onClick={() => setBillingType("monthly")}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                billingType === "monthly"
                  ? "bg-[#11613A] text-white shadow-sm"
                  : "text-gray-600"
              }`}
            >
              {locale === "ar" ? "شهري" : "Monthly"}
            </button>

            <button
              onClick={() => setBillingType("yearly")}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                billingType === "yearly"
                  ? "bg-[#11613A] text-white shadow-sm"
                  : "text-gray-600"
              }`}
            >
              {locale === "ar" ? "سنوي" : "Yearly"}
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {plansData?.map((plan, index) => (
            <div
              key={index}
              className="rounded-xl border border-[#8BC34A] bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              {/* Badge */}
              <div className="mb-4 flex justify-start">
                <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-600">
                  {locale === "ar" ? plan.tagAr : plan.tagEn}
                </span>
              </div>

              {/* Price */}
              <div className="text-start">
                <h3 className="flex items-end gap-2 text-4xl font-bold text-[#243B53]">
                  {billingType === "monthly"
                    ? Number(plan.monthlyprice).toLocaleString()
                    : Number(plan.yearlyprice).toLocaleString()}

                  <span className="mb-1 text-sm font-normal text-gray-400">
                    {locale === "ar"
                      ? billingType === "monthly"
                        ? "ريال / شهر"
                        : "ريال / سنة"
                      : billingType === "monthly"
                        ? "SAR / Month"
                        : "SAR / Year"}
                  </span>
                </h3>

                <p className="my-3 text-sm leading-6 text-gray-500">
                  {locale === "ar" ? plan.descAr : plan.descEn}
                </p>
              </div>

              {/* Button */}
              <ReusableLink
                href="/contact"
                title={t("plans.button")}
                className="!rounded bg-[#11613A]"
              />

              {/* Features */}
              <ul className="mt-6 space-y-3">
                {plan.features?.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-start gap-2 text-gray-600"
                  >
                    <CheckCircle size={16} className="text-gray-400" />

                    <span>
                      {locale === "ar" ? feature.titleAr : feature.titleEn}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
