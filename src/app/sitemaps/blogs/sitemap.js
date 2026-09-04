import { getBlogsAllData } from "../../../../services/blogs";

const locales = ["ar", "en"];

export default async function sitemap() {
    const SITE_URL =
        process.env.NEXT_PUBLIC_SITE_URL || "https://etmam.sa";

    const blogs = await getBlogsAllData();

    return locales.flatMap(
        (locale) =>
            blogs?.data?.blogs?.map((blog) => ({
                url: `${SITE_URL}/${locale}/blog/${blog.slug}`,
                lastModified: blog.updatedAt,
            })) || []
    );
}