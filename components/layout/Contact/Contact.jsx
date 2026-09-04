"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa";
import { MdLocationOn, MdOutlineMailOutline } from "react-icons/md";
import { LuPhone } from "react-icons/lu";

export const Contact = ({ contactData, defaultTopic = "" }) => {
  const t = useTranslations("contact");
  const locale = useLocale();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const API_BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "";

  const contentDir = locale === "en" ? "rtl" : "ltr";

  const inputClass =
    "w-full rounded-md text-end border border-[#dfe7dd] bg-white px-4 py-3 text-sm text-[#1f2937] outline-none transition placeholder:text-[#9ca3af] focus:border-[#2f7a49] focus:ring-1 focus:ring-[#2f7a49]/20";

  const labelClass =
    "mb-2 block text-end text-sm font-medium text-[#5f6d63]";

  const contactCards = [
    {
      key: "phone",
      icon: LuPhone,
      value: contactData?.phone,
      className: "bg-[#2f7a49] text-white border-[#2f7a49]",
      iconClassName: "text-white",
      valueClassName: "text-white/95",
    },
    {
      key: "whatsapp",
      icon: FaWhatsapp,
      value: contactData?.whatsApp,
      className: "bg-white text-[#1f6f42] border-[#b4c2b8]",
      iconClassName: "text-[#1f6f42]",
      valueClassName: "text-[#1f6f42]",
    },
    {
      key: "email",
      icon: MdOutlineMailOutline,
      value: contactData?.email,
      className: "bg-white text-[#1f6f42] border-[#b4c2b8]",
      iconClassName: "text-[#1f6f42]",
      valueClassName: "text-[#1f6f42]",
    },
    {
      key: "location",
      icon: MdLocationOn,
      value: contactData?.location,
      className: "bg-[#2f7a49] text-white border-[#2f7a49]",
      iconClassName: "text-white",
      valueClassName: "text-white/95",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const formData = new FormData(e.target);

      const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        topic: formData.get("topic"),
        message: formData.get("message"),
      };

      const response = await fetch(
        `${API_BASE_URL}/contact/form`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        console.log(result);
        throw new Error(
          result.message || "حدث خطأ أثناء إرسال الرسالة"
        );
        
      }

      setSuccess(
        result.message || "تم إرسال رسالتك بنجاح"
      );

      e.target.reset();
    } catch (err) {
      console.log(err.message );
      
      setError(
        err.message || "حدث خطأ غير متوقع"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      dir={contentDir}
      className="relative isolate overflow-hidden bg-[#f6f8f3] py-16 lg:py-24"
    >
      <Image
        src="/images/EllipseLeft.png"
        alt=""
        width={230}
        height={230}
        className="pointer-events-none absolute -left-16 top-2 hidden w-44 opacity-50 lg:block"
      />

      <Image
        src="/images/waves.png"
        alt=""
        width={110}
        height={60}
        className="pointer-events-none absolute end-[8%] top-7 hidden w-25 opacity-90 sm:block"
      />

      <Image
        src="/images/LDots.png"
        alt=""
        width={100}
        height={100}
        className="pointer-events-none rotate-90 absolute bottom-6 start-16 hidden w-12 opacity-90 sm:block"
      />

      <div className="relative z-10 mx-auto w-[90%] max-w-7xl lg:w-[85%]">
        <div className="grid items-start gap-10 xl:grid-cols-[1.05fr_0.95fr]">
          <div
            dir={contentDir}
            className="mx-auto w-full max-w-[560px]"
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {contactCards.map(
                ({
                  key,
                  icon: Icon,
                  value,
                  className,
                  iconClassName,
                  valueClassName,
                }) => (
                  <div
                    key={key}
                    className={`flex min-h-[180px] flex-col items-center justify-center rounded-[28px] rounded-bl-none border px-4 py-5 text-center shadow-[0_12px_30px_rgba(18,97,58,0.08)] transition-transform duration-300 hover:-translate-y-1 ${className}`}
                  >
                    <Icon
                      className={`mb-3 text-3xl sm:text-[2rem] ${iconClassName}`}
                    />

                    <p className="text-sm font-medium sm:text-[15px]">
                      {t(`info.${key}.label`)}
                    </p>

                    <p
                      dir={
                        key === "location"
                          ? contentDir
                          : "ltr"
                      }
                      className={`mt-1 text-sm font-semibold sm:text-[15px] ${valueClassName}`}
                    >
                      {key === "phone" ? (
                        <a href={`tel:${value}`}>
                          {value}
                        </a>
                      ) : key === "whatsapp" ? (
                        <a
                          href={`https://wa.me/${value}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {value}
                        </a>
                      ) : key === "email" ? (
                        <a href={`mailto:${value}`}>
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>

          <div
            dir={contentDir}
            className="mx-auto w-full max-w-[500px]"
          >
            <div className="mb-8 text-end">
              <h2 className="text-3xl font-bold text-[#111827] lg:text-4xl">
                {t("section.title")}
              </h2>

              <p className="mt-4 whitespace-pre-line text-sm leading-8 text-[#7b847d] lg:text-[15px]">
                {t("section.description")}
              </p>
            </div>

            <form
              dir={contentDir}
              className="space-y-4 text-end"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
               
                <div>
                  <label
                    htmlFor="contact-email"
                    className={labelClass}
                  >
                    {t("form.email.label")}
                  </label>

                  <input
                    name="email"
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={t(
                      "form.email.placeholder"
                    )}
                    className={inputClass}
                  />
                </div>
                 <div>
                  <label
                    htmlFor="contact-name"
                    className={labelClass}
                  >
                    {t("form.name.label")}
                  </label>

                  <input
                    name="name"
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={t(
                      "form.name.placeholder"
                    )}
                    className={inputClass}
                  />
                </div>

              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className={labelClass}
                >
                  {t("form.subject.label")}
                </label>

                <input
                  name="topic"
                  id="contact-subject"
                  type="text"
                  required
                  defaultValue={defaultTopic}
                  placeholder={t(
                    "form.subject.placeholder"
                  )}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className={labelClass}
                >
                  {t("form.message.label")}
                </label>

                <textarea
                  name="message"
                  id="contact-message"
                  rows={5}
                  required
                  placeholder={t(
                    "form.message.placeholder"
                  )}
                  className={`${inputClass} min-h-[120px] resize-none`}
                />
              </div>

              {success && (
                <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-700">
                  {success}
                </div>
              )}

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                  {error}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="mx-auto flex h-12 w-full max-w-[260px] items-center justify-center rounded-full bg-[#11613A] px-8 text-base font-semibold text-white transition hover:bg-[#0e5432] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading
                    ? "جاري الإرسال..."
                    : t("form.submit")}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
