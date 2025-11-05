import axios from "axios";

export async function getMethod(url) {
    const apikey = import.meta.env.VITE_API_KEY;
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://192.168.68.236:8000";
    try {

        const response = await axios.get(`${baseUrl}/api/${url}`,{ 
            headers: {
                "api-key": apikey,
                "Content-Type": "application/json",
            },
        });
        return response.data;  // axios already parses JSON for you
    } catch (error) {
        throw error;  
    }
}