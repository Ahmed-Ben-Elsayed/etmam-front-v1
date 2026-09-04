const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '';

export const PostRequestData = async (requestData) => {
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_BASE_URL}/consultations`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestData),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error(data);
            return null;
        }

        return data;
    } catch (error) {
        console.error("Error posting request data:", error);
        return null;
    }
};