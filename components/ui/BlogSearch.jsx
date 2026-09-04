"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

export const BlogSearch = ({
  placeholder,
  defaultValue = "",
  onSearch,
}) => {
  const t = useTranslations("home");

  const ph =
    placeholder ?? t("blog.searchPlaceholder");

  const [value, setValue] = useState(defaultValue);

  const handleSearch = () => {
    onSearch?.(value);
  };

  return (
    <div className="overflow-hidden rounded border border-[#E5E7EB] bg-white shadow-[0_16px_40px_rgba(17,97,58,0.05)]">
      <div className="flex items-stretch">
        <button
          type="button"
          onClick={handleSearch}
          aria-label={t("blog.searchPlaceholder")}
          className="grid h-14 w-14 shrink-0 place-items-center bg-[#11613A] text-white transition-colors duration-300 hover:bg-[#0d4f2f]"
        >
          <Image
            src="/images/iconamoon_search-light.png"
            alt=""
            width={20}
            height={20}
          />
        </button>

        <input
          type="text"
          value={value}
          onChange={(e) =>
            setValue(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          placeholder={ph}
          className="min-w-0 flex-1 bg-[#F5F5F5] px-4 text-right text-sm text-[#111827] outline-none placeholder:text-[#9CA3AF]"
        />
      </div>
    </div>
  );
};