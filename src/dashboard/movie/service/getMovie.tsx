import axios  from "axios";



export const getMovie = async () => {
    try {
        const res = await axios.get(`${import.meta.env.VITE_API_KEY}/movie?ts=${Date.now()}`);
        return res.data.data;
    } catch (error) {
        return (error);
    }
}
