import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import React from "react";

export const ReusableLink = ({
  href,
  title,
  transperant,
  className = "",
  icon: Icon,
}) => {
  const locale = useLocale();
  return (
    <Link
      href={href}
      prefetch={true}
      className={`${
        transperant
          ? "text-[14px] flex justify-center items-center hover:bg-white gap-3 hover:text-[#11613A] border border-white bg-transparent text-white py-2 px-3 rounded-3xl duration-300 transition-all"
          : "text-[14px] hover:text-[#11613A] border flex justify-center items-center gap-3 hover:border-[#11613A] border-[#11613A] hover:bg-transparent bg-[#11613A] text-white py-2 px-3 rounded-3xl duration-300 transition-all"
      } ${className}`}
    >
      {Icon && <Icon className={`mt-1 text-lg ${locale==="en" ? "rotate-180" : ""} `}/>}
      {title}
    </Link>
  );
};
