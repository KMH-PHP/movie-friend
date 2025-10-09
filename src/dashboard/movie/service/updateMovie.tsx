import axios from "axios";

interface MovieData {
    name: string;
    movieUrl: string;
    loveCount: number;
    review: string;
    category: string;
    imageUrl: string;
}

export const updateMovie = async (id: string, movie: MovieData) => {
    try {
        const res = await axios.put(`${import.meta.env.VITE_API_KEY}/movie/${id}`, movie);
        return res.data;
    } catch (error) {
        console.log(error)
        throw error
    }
}
