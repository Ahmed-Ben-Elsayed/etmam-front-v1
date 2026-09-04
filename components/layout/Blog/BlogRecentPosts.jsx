import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export const BlogRecentPosts = ({
  title,
  items = [],
}) => {
  const t = useTranslations("home");
  const sectionTitle = title ?? t("blog.recentPostsTitle");
  return (
    <section className="rounded border !z-50 border-[#E5E7EB] bg-[#F5F5F5] p-5 shadow-[0_16px_40px_rgba(17,97,58,0.05)]">
      <h2 className="text-xl font-bold text-[#000000]">{sectionTitle}</h2>

      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <Link
            href={`/blog/${item.slug}`}
            prefetch={true}
            key={item.id}
            className="flex w-full items-center gap-3   p-3 text-start transition-all duration-300 hover:border-[#90C054] rounded cursor-pointer hover:bg-[#ffffff]"
          >
            <Image
              src={item.image}
              alt={item.title}
              width={68}
              height={68}
              className="h-16 w-16 rounded-xl object-cover"
            />

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-6 text-[#111827]">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">{item.category} - {item.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
