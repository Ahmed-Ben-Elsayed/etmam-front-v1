import React from "react";
import Image from "next/image";
import { ReusableLink } from "../../ui/ReusableLink";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export const Services = ({ Services, serviceType = "legal" }) => {
  const t = useTranslations("home");
  const locale = useLocale();
  const servicesData = Services || [];
  const isConsulting = serviceType === "consulting";
  const serviceBasePath = isConsulting ? "consulting-services" : "legal-services";
  const getServiceHref = (service) =>
    isConsulting
      ? `/consulting-services/categories/${service.slug}`
      : `/Premium-Residency/${service.slug}`;

  return (
    <section
      className="
        services
        w-full
        min-h-screen
        flex
        flex-col
        items-center
        justify-center
        py-20
        px-5
      "
    >
      {/* Heading */}
      <h2
        className="
          text-3xl
          lg:text-5xl
          text-white
          font-bold
          text-center
          z-50
          leading-[50px]
         
        "
      >
        {t("services.heading")}
      </h2>

      {/* Description */}
      <p
        className="
          text-[#F5F5F5E8]
          text-[16px]
          lg:text-lg
          mt-7
          text-center
          max-w-187.5
          leading-8.75
        "
      >
        {t("services.description")}
      </p>

      {/* Cards */}
      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-7
          mt-15
          w-[85%]
        "
      >
        {servicesData.filter((e)=>e.isPublished).map((service , i) => (
          <Link prefetch={true} key={i} href={getServiceHref(service)}>
            <div
              className="
              rounded-2xl
              p-10
              z-50
              flex
              flex-col
              items-start
              text-center
              transition-all
              duration-300
              border
              bg-[#F5F5F5]
              border-[#E7E7E7]

              hover:bg-[#9BC655]
              hover:border-[#CDE18F]
              hover:-translate-y-2

              group
              cursor-pointer
            "
            >
              {/* Icon */}
              <div
                className="
                w-13.75
                h-13.75
                rounded-lg
                flex
                items-center
                justify-center
                bg-[#ECECEC]

                group-hover:bg-[#FFFFFF1F]

                transition-all
                duration-300
              "
              >
                <Image
                  src={service.icon || service.img}
                  alt={locale === "ar" ? service.titleAr : service.titleEn}
                  width={28}
                  height={28}
                />
              </div>

              {/* Title */}
              <h3
                className="
                mt-6
                text-xl
                font-bold
                text-black

                group-hover:text-white

                transition-all
                duration-300
              "
              >
                {locale === "ar"
                  ? service.titleAr
                  : service.titleEn || t(`services.cards.${service.id}.title`)}
              </h3>

              {/* Description */}
              <p
                className="
                mt-4
                text-[14px]
                leading-7.5
                text-[#8B8B8B]

                group-hover:text-[#F5F5F5]

                transition-all
                duration-300
              "
              >
                {locale === "ar"
                  ? service?.descAr
                  : service?.descEn ||
                    t(`services.cards.${service.id}.description`)}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Button */}
      <div
        className="mt-10 z-50"
      >
        <ReusableLink
          href={`/${serviceBasePath}`}
          title={t("services.viewMore")}
          className="w-fit  mx-auto z-50 md:mx-0 border-[#11613A]  bg-[#11613A] hover:text-white hover:border-white text-[16px] rounded!"
        />
      </div>
    </section>
  );
};
