"use client";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Globe } from "lucide-react";
import { useLocale } from "next-intl";
export const LangChanger = () => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const changeLocale = () => {
    const newLocale = locale === "ar" ? "en" : "ar";
    router.push(pathname, { locale: newLocale });
  };
  return (
    <button
      className="flex items-center gap-2 cursor-pointer rounded-full border border-[#11613A] px-4 py-2 text-[#11613A] transition-all hover:bg-[#11613A] hover:text-white text-sm font-semibold"
      onClick={changeLocale}
    >
      <Globe size={16} />
      <span>{locale === "ar" ? "EN" : "AR"}</span>
    </button>
  );
};
