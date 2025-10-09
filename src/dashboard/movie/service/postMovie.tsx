import axios from "axios";

interface MovieData {
    name: string;
    movieUrl: string;
    loveCount: number;
    review: string;
    category: string;
    imageUrl: string;
}

export const addMovie = async (movie: {name: string,
    movieUrl: string,
    loveCount: number,
    review: string,
    category: string,
    imageUrl: string}) => {
    try {
        const res = await axios.post(`${import.meta.env.VITE_API_KEY}/movie`,movie);
        return res.data;
    } catch (error) {
        console.error('Error adding movie:', error);
        throw error;
    }
}
