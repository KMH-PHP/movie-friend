    import axios from "axios";

    export const getCategory = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_KEY}/category?ts=${Date.now()}`)
            // console.log(res.data)
            return res.data.data;
        } catch (error) {
            console.error("Error fetching categories", error);
            throw error;
        }
    }