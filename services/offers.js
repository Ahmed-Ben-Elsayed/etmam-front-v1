const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

export const getoffersData = async ({ revalidate = 60 } = {}) => {
    try {
        const response = await fetch(
            `${API_BASE_URL}/offers/page-content`,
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

export const getOfferDataBySlug = async (slug, { revalidate = 60 } = {}) => {
    try {
        const response = await fetch(
            `${API_BASE_URL}/offers/offer/${slug}`,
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
        console.error("Error fetching offer data:", error);
        return null;
    }
};
