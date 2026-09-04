const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

export const getConsultingServicesData = async () => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/services/consulting/page-content`,
            {
                next: {
                    revalidate: 3600,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error(data);
            return null;
        }

        return data;
    } catch (error) {
        console.error("Error fetching consulting services data:", error);
        return null;
    }
};

export const getConsultingCategoryDataBySlug = async (slug) => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/services/consulting-categories/${slug}`,
            {
                next: {
                    revalidate: 3600,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error(data);
            return null;
        }

        return data;
    } catch (error) {
        console.error("Error fetching consulting category data:", error);
        return null;
    }
};

export const getConsultingServicesDataBySlug = async (slug) => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/services/consulting/service/${slug}`,
            {
                next: {
                    revalidate: 3600,
                },
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error(data);
            return null;
        }

        return data;
    } catch (error) {
        console.error("Error fetching consulting service data:", error);
        return null;
    }
};
