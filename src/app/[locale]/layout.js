import "./globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { Cairo } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";

import { Navbar } from "../../../components/layout/home/Navbar";
import { Footer } from "../../../components/layout/home/Footer";
import { SeoCustomCode } from "../../../components/seo/SeoCustomCode";

import { getfooterData } from "../../../services/fotter";
import { getLegalSerevicesData } from "../../../services/legalservices";
import { getcontactData } from "../../../services/contact";
import { getSeoData } from "../../../services/seo";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa"
  ),
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default async function RootLayout({
  children,
  params,
}) {
  const { locale } = await params;

  const [
    footerData,
    legalServicesData,
    contactData,
    globalSeoResponse,
  ] = await Promise.all([
    getfooterData(),
    getLegalSerevicesData(),
    getcontactData(),
    getSeoData("global"),
  ]);

  const globalSeo = globalSeoResponse?.data || null;

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <body className={`${cairo.className} min-h-screen`}>
        <SeoCustomCode
          headCode={globalSeo?.headCode}
          bodyCode={globalSeo?.bodyCode}
        />
        <NextIntlClientProvider>
          <Navbar />

          {children}

          <Footer
            contactData={contactData?.data}
            footerData={footerData?.data}
            legalServicesData={
              legalServicesData?.data?.services
            }
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
