const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
export const getBlogsData = async ({
  page = 1,
  search = "",
  limit = 10,
    category= "",
  revalidate = null,
} = {}) => {    
  try {
    const params = new URLSearchParams();

    params.set("page", page);
    params.set("limit", limit);
    params.set("category", category);
        if (search) {
        params.set("search", search);
        }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/blogs?${params.toString()}`,
      revalidate
        ? {
            next: {
              revalidate,
            },
          }
        : {
            cache: "no-store",
          }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error(data);
      return null;
    }

    return data;
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return null;
  }
};
export const getBlogsAllData = async ({ revalidate = 60 } = {}) => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/blogs/page-content`,
            revalidate
                ? {
                    next: {
                        revalidate,
                    },
                }
                : {
                    cache: "no-store",
                }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error(data);
            return null;
        }

        return data;
    } catch (error) {
        console.error("Error fetching home data:", error);
        return null;
    }
};
export const getBlogDataBySlug = async (slug, { revalidate = 60 } = {}) => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/blogs/post/${slug}`,
            revalidate
                ? {
                    next: {
                        revalidate,
                    },
                }
                : {
                    cache: "no-store",
                }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error(data);
            return null;
        }

        return data;
    } catch (error) {
        console.error("Error fetching home data:", error);
        return null;
    }
};

