import axios from "axios";

export async function auth_Verify(url, data) {
    const apikey = import.meta.env.VITE_API_KEY;
    const baseUrl = import.meta.env.VITE_API_BASE_URL;
    try {
        const response = await axios.post(`${baseUrl}/api/${url}`, data, {
            headers: {
                "api-key": apikey,
                "Content-Type": "application/json",
                "authorization": `Bearer ${localStorage.getItem("token")}`,
            },
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}