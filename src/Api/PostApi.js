import axios from "axios";
export async function postapi(url, data, headers = {} , withCredentials = false) {
    const apikey = import.meta.env.VITE_API_KEY;
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://192.168.68.236:8000";
    const updatedHeaders = {
        "api-key": apikey,
        "Content-Type": "application/json",
        ...headers,
    };
    try {

        const response = await axios.post(`${baseUrl}/api/${url}`,data,{
                headers: updatedHeaders,
                withCredentials: withCredentials, 
            }
        );
        return response.data;  // Axios automatically parses JSON for you
    } catch (error) {
        // Log detailed error information for debugging
        throw error;  // rethro
    }
}