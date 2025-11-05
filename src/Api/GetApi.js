import axios from "axios";
import { env } from "process";
export async function getapi(url) {
    const apikey = import.meta.env.VITE_API_KEY;
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://192.168.68.236:8000";
    try {

        const response = await axios.post(`${baseUrl}/api/${url}`, {}, { 

            headers: {
                "api-key": apikey,
                "Content-Type": "application/json",
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}