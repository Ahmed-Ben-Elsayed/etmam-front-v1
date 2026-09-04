import { useLocale } from "next-intl";
import Image from "next/image";
import { useTranslations } from "next-intl";

const requestSteps = [
  { id: "1", key: "step1", icon: "/images/iconamoon_search-light.png" },
  { id: "2", key: "step2", icon: "/images/solar_folder-broken.png" },
  { id: "3", key: "step3", icon: "/images/wpf_checkmark.png" },
];

export const HowRequest = () => {
  const locale = useLocale();
  const t = useTranslations("home");

  return (
    <section className="relative mx-auto w-[85%] overflow-hidden py-10 lg:min-h-screen lg:py-15">
      <Image
        src="/images/LDots.png"
        alt=""
        width={70}
        height={70}
        className="absolute object-contain end-0 top-19 opacity-0 lg:opacity-80"
      />

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-[780px] text-center">
          <h2 className="text-2xl font-bold leading-tight text-[#2B2B2B] lg:text-4xl">{t("howRequest.heading")}</h2>

          <p className="mt-6 text-sm leading-8 text-[#8C8C8C] sm:text-base lg:text-lg">{t("howRequest.description")}</p>
        </div>

        <div className="mt-16 flex flex-col gap-12 lg:mt-20 lg:flex-row lg:items-start lg:justify-between">
          <div className="w-full lg:w-[48%]">
            <div className="relative space-y-10">
              <div className="absolute md:bottom-15 bottom-15 start-[19px] top-6 w-px border-r-2 border-dashed border-[#D0D0D0]" />

              {requestSteps.map((step) => (
                <div key={step.id} className="relative ps-16">
                  <span className="absolute start-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-[#3C8E55] text-lg font-bold text-white ">{step.id}</span>

                  <h3 className="text-2xl font-bold text-[#2B2B2B]">{t(`howRequest.${step.key}.title`)}</h3>

                  <p className="mt-3 text-sm leading-8 text-[#8A8A8A] sm:text-base">{t(`howRequest.${step.key}.description`)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="  -mt-15  relative  lg:w-[48%]">
            <Image
              src="/images/optimized/request-man.webp"
              alt="how request"
              width={700}
              height={700}
              sizes="(max-width: 1024px) 85vw, 40vw"
              className={`${locale === "ar" ? "md:ms-29" : "md:me-29"}   object-contain bg-transparent`}
              style={{ background: "transparent" }}
            />
            <div className="absolute md:bottom-14 bottom-8 lg:-start-3 start-10 flex flex-row-reverse   items-center gap-6 rounded-lg md:ps-10 ps-3 md:pe-25 pe-10 md:py-3 py-1 font-bold bg-white borer-[#11613A] border-1 text-[#11613A]">
              <p>{t("howRequest.tagline")}</p>
              <Image
                alt="star"
                src={'/images/star.png'}
                width={100}
                height={100}
                className="w-[30px] h-[30px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
