        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';
        export const getSeoData = async (identifier) => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/seo/${identifier}`,
                    {
                        next: {
                            revalidate:3600,
                        },
                    }
                );

                const data = await response.json();
                
                if (!response.ok) {
                    return null;
                }

                return data;
            } catch (error) {
                return null;
            }
        };