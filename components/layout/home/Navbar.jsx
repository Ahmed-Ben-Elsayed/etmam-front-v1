"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { ReusableLink } from "../../ui/ReusableLink";
import { LangChanger } from "../../ui/LangChanger";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { Link } from "@/i18n/navigation";
const navLinks = [
  {
    titleKey: "navbar.home",
    href: "/",
  },
  {
    titleKey: "navbar.about",
    href: "/about",
  },
  {
    titleKey: "navbar.legalServices",
    href: "/Premium-Residency",
  },
  {
    titleKey: "navbar.consultingServices",
    href: "/consulting-services",
  },
  {
    titleKey: "navbar.offers",
    href: "/offers",
  },
  {
    titleKey: "navbar.blog",
    href: "/blog",
  },
  {
    titleKey: "navbar.packages",
    href: "/packages",
  },
];

export const Navbar = () => {
  const t = useTranslations("home");
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const navRef = useRef(null);
  const path = usePathname();

  useEffect(() => {
    const normalizedPath = path.replace(/^\/(ar|en)/, "") || "/";

    const currentLink = navLinks.find((link) => link.href === normalizedPath);

    if (currentLink) {
      setActiveLink(currentLink.href);
    }
  }, [path]);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (open && navRef.current && !navRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <nav
      ref={navRef}
      className="fixed z-[9999999] !w-[85%]  top-0 inset-x-0 z-50 mx-auto w-full max-w-7xl bg-white/95 backdrop-blur-sm py-3 px-3 sm:px-5 lg:px-10 rounded-b-[30px] shadow-xl border-b border-gray-200"
    >
      <div className="flex items-center justify-between gap-3 sm:gap-4">
        <Link href="/" prefetch={true} className="inline-flex items-center">
          <Image
            src="/images/optimized/logo.webp"
            alt="logo"
            width={800}
            height={800}
            sizes="80px"
            style={{ width: "76px", height: "auto" }}
          />
        </Link>

        <div className="hidden flex-1 justify-center lg:flex">
          <ul className="flex flex-wrap items-center justify-center gap-5 text-black font-semibold text-[15px]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  prefetch={true}
                  className={`
                    transition-colors hover:text-[#11613A] duration-300
                    ${activeLink === link.href ? "text-[#11613A]" : ""}
                  `}
                >
                  {t(link.titleKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <ReusableLink href="/contact" title={t("header.buttonContact")} />
          <LangChanger />
        </div>
        <div className="lg:hidden w-full flex items-center justify-end gap-4">
          <LangChanger />
        </div>
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white p-3 text-black transition hover:border-gray-300 hover:bg-gray-50 lg:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          <span className="sr-only">Toggle navigation</span>
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <>
                <path d="M3 12h18" />
                <path d="M3 6h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div
        className={`absolute left-1/2 top-full z-40 mt-3 -translate-x-1/2 w-[calc(100%-1.5rem)] rounded-3xl border border-gray-200 bg-white/95 p-3 shadow-xl lg:hidden transition-all duration-300 ease-in-out ${
          open
            ? "max-h-[65vh] opacity-100 translate-y-0 pointer-events-auto overflow-y-auto"
            : "max-h-0 opacity-0 -translate-y-2 pointer-events-none"
        }`}
        hidden={!open}
      >
        <ul className="flex flex-col gap-3 text-black font-semibold text-[15px]">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                prefetch={true}
                className="block rounded-2xl px-3 py-2 transition-colors hover:bg-[#f0fdf4] hover:text-[#11613A]"
              >
                {t(link.titleKey)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex gap-4 justify-center">
          <ReusableLink
            href="/contact"
            title={t("header.buttonContact")}
            className="w-full text-center"
          />
        </div>
      </div>
    </nav>
  );
};
