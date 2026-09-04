const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
export const getHomeData = async () => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/home/page-content`,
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
        console.error("Error fetching home data:", error);
        return null;
    }
};