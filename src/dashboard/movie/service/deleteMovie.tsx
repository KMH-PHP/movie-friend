import axios from "axios";

export const deleteMovie = async (id: string) => {
    try {
        const res = await axios.delete(`${import.meta.env.VITE_API_KEY}/movie/${id}`);
        console.log(res.data, "res")
        return id
    } catch (error) {
        console.log(error, "error")
        throw error
    }
}
