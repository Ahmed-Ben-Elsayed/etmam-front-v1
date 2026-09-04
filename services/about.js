const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
export const getAboutData = async () => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/about/page-content`,
            {
                next: {
                    revalidate: 86400,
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
        console.error("Error fetching home data:", error);
        return null;
    }
};