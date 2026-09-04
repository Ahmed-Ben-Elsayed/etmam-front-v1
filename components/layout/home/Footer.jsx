import { FaWhatsapp } from "react-icons/fa";
import { LuPhone } from "react-icons/lu";
import { MdOutlineLocationOn, MdOutlineMailOutline } from "react-icons/md";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export const Footer = ({ footerData, legalServicesData, contactData }) => {

  const t = useTranslations("home");
  const locale = useLocale();
  const quickLinks = Array.isArray(footerData?.FastLink) ? footerData.FastLink : [];
  const socials = Array.isArray(footerData?.socials) ? footerData.socials : [];
  const legalServices = Array.isArray(legalServicesData) ? legalServicesData : [];
  const email = contactData?.email || "";
  const phone = contactData?.phone || "";
  const whatsApp = contactData?.whatsApp || "";
  const location = contactData?.location || "";
  const whatsAppNumber = whatsApp.replace(/\D/g, "");

  return (
    <footer className="footer text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2 flex flex-col items-start text-start">
            {footerData?.logo && (
              <img
                src={footerData.logo}
                alt="Etmam"
                className="w-50 h-auto"
                loading="lazy"
                decoding="async"
              />
            )}

            <h3 className="text-2xl relative ms-10 font-light leading-relaxed mt-4">
              {locale === "ar" ? footerData?.titleAr : footerData?.titleEn}
              <span className="text-sm absolute h-[2px] -start-8 top-3 w-7 bg-white mt-2 block" />
            </h3>
          </div>

          {/* Quick Links */}
          <div className="text-start">
            <h4 className="font-bold text-white mb-4 border-b-1 border-white pb-2">
              {t("footer.quickLinks")}
            </h4>

            <ul className="space-y-2 text-white text-sm">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.url}
                    prefetch={true}
                    className="hover:text-green-500"
                  >
                    {locale === "ar" ? link.titleAr : link.titleEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Services */}
          <div className="text-start">
            <h4 className="font-bold text-white mb-4 border-b-1 border-white pb-2">
              {t("footer.legalServicesHeading")}
            </h4>

            <ul className="space-y-2 text-sm">
              {legalServices.filter((e)=>e.isPublished).map((service, index) => (
                <li key={index}>
                  <Link href={`/Premium-Residency/${service?.slug}`} prefetch={true}>
                    {locale === "ar" ? service.titleAr : service.titleEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-start">
            <h4 className="font-bold mb-4 border-b-1 border-white pb-2">
              {t("footer.contactHeading")}
            </h4>

            <ul className="space-y-3 text-sm">
              {email && (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="flex justify-start items-center gap-2 hover:text-green-500"
                  >
                    <MdOutlineMailOutline className="text-[16px] shrink-0" />
                    <span dir="ltr">{email}</span>
                  </a>
                </li>
              )}

              {phone && (
                <li>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="flex justify-start items-center gap-2 hover:text-green-500"
                  >
                    <LuPhone className="text-[16px] shrink-0" />
                    <span dir="ltr">{phone}</span>
                  </a>
                </li>
              )}

              {whatsAppNumber && (
                <li>
                  <a
                    href={`https://wa.me/${whatsAppNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-start items-center gap-2 hover:text-green-500"
                  >
                    <FaWhatsapp className="text-[16px] shrink-0" />
                    <span dir="ltr">{whatsApp}</span>
                  </a>
                </li>
              )}

              {location && (
                <li>
                  <span className="flex justify-start items-center gap-2">
                    <MdOutlineLocationOn className="text-[16px] shrink-0" />
                    {location}
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div dir="ltr" className="bg-[#F4F1EB] py-4">
        <div className=" lg:w-[60%] container  px-6 flex flex-col md:flex-row justify-between  items-center">
          <div className="flex gap-6 text-[#11613A] text-xl">
            {socials.map((social, index) => (
              <a
                href={social.url}
                key={index}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={social.icon}
                  alt={social.url}
                  className="w-5"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            ))}
          </div>

          <Link
            href={"/conditions"}
            prefetch={true}
            className="text-[#11613A] !text-center text-sm font-semibold mt-3 md:mt-0"
          >
            {t("footer.legalText")}
          </Link>

            <div className="absolute end-10">
                 <a
            href="https://wa.me/201068762490"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#11613A] !text-center text-sm font-semibold mt-3 md:mt-0 hover:underline"
          >
            {t("footer.supportText")}
          </a>
            </div>
        </div>
      </div>
    </footer>
  );
};
