import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
export const BlogCategories = ({
  title,
  items = [],
}) => {
  const t = useTranslations("home");
  const sectionTitle = title ?? t("blog.categoriesTitle");

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-[#000000]">{sectionTitle}</h2>

    <div className="space-y-4">
        {items.map((item) => (
          <Link href={`/blog?category=${item.slug}`} prefetch={true}
            key={item.id}
            className="group cursor-pointer relative block h-24 w-full overflow-hidden rounded-md border border-[#E5E7EB] bg-[#0f172a] text-start shadow-[0_12px_30px_rgba(17,97,58,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(17,97,58,0.12)]"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/60" />

            <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
              <p className="text-xl font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
                {item.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
