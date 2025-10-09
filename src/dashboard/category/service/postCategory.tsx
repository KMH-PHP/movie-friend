import axios from "axios";

export const postCategory = async (categoryName: string) => {
    try {
        const res = await axios.post(`${import.meta.env.VITE_API_KEY}/category`,{ categoryName });
        return res.data;
    } catch (error) {
        console.error("Error posting category", error);
        throw error;
    }
};
