"use client";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
export const  BlogPostCard = ({ post , inside }) => {
  const t = useTranslations("home");
  const router = useRouter();
  return (
    <article
      onClick={ !inside ?  () => router.push(`/blog/${post?.slug}`) : "" }
      className="group cursor-pointer mt-3 overflow-hidden "
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={post.image || "/images/blog.jpg"}
          alt={post.title || "blog post"}
          fill
          sizes="(max-width: 768px) 85vw, (max-width: 1024px) 42vw, 30vw"
          className="object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className=" my-5 text-start">
        <span className="rounded bg-[#11613A] px-4 py-1 text-md mb-2 font-semibold text-white shadow-sm">
          {post.category}
        </span>
        <h3 className="text-2xl mt-4 font-bold leading-10 text-[#111827]">
          {post.title}
        </h3>

        <p className="mt-4 text-[15px] leading-8 text-[#6B7280]">
          {post.excerpt}
        </p>
        <hr className=" text-gray-300 my-2" />
        <div className="mt-5 flex flex-wrap items-center gap-6 text-sm text-[#6B7280]">
          <div className="flex items-center gap-2">
            <Image src="/images/date.png" alt="date" width={18} height={18} />
            <span>{post.date}</span>
          </div>

          <div className="flex items-center gap-2">
            <Image
              src="/images/comment.png"
              alt="comment"
              width={18}
              height={18}
            />
            <span>{post.comments} {t("blog.commentLabel")}</span>
          </div>

          <div className="flex items-center gap-2">
            <Image src="/images/user.png" alt="user" width={18} height={18} />
            <span> {post.author}</span>
          </div>

          <div className="flex items-center gap-2">
            <Image src="/images/time.png" alt="time" width={18} height={18} />
            <span>{post.readTime} </span>
          </div>
        </div>
        {post?.desc && (
          <div className="desc my-2 mt-3 text-sm font-semibold text-[#0a0a06ba] leading-9 whitespace-pre-line">
            {post.desc}
          </div>
        )}
      </div>
      <hr className=" text-gray-300 my-2" />
    </article>
  );
};
