import React, { useState, useEffect } from 'react'
import { FaLongArrowAltLeft } from "react-icons/fa";
import { useNavigate, useParams } from 'react-router-dom';

import { IoCloudDoneOutline } from "react-icons/io5";
import { IoCloudUploadOutline } from "react-icons/io5";
import {  addMovie } from './service/postMovie';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteMovie } from './service/deleteMovie';
import { getMovie } from './service/getMovie';
import { getCategory } from '../category/service/getCategory';
import { updateMovie } from './service/updateMovie';

interface MovieData {
    name: string;
    movieUrl: string;
    loveCount: number;
    review: string;
    category: string;
    imageUrl: string;
}



const linkStyle = () => ({
    background: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    
        textDecoration: 'none',
        fontSize: '25px',
        fontFamily: 'ui-serif',
})

const AddMovie: React. FC= () => {
    const navigate = useNavigate();
    const queryClient= useQueryClient();
    const { id } = useParams();

    const { data: movies } = useQuery({
        queryKey: ['movies'],
        queryFn: getMovie
      })

    const editMovie = movies?.find((m: string) => m._id === id);

    console.log(editMovie)

    const [noImage, setNoImage ] = useState(true);
    const [name, setName] = useState(editMovie?.name || "");
    const [telegramLink, setTelegramLink] = useState(editMovie?.movieUrl || "");
    const [loveCount, setLoveCount] = useState(editMovie?.loveCount || 0);
    const [review, setReview] = useState(editMovie?.review || "");
    const [category, setCategory] = useState(editMovie?.category || "");
    const [imageUrl, setImageUrl] = useState(editMovie?.imageUrl || "");

    const {data: categories, isLoading }= useQuery({queryKey: ['category'],
        queryFn: getCategory

    })

    // const addMutation = useMutation(
    //     {
    //         mutationFn: addMovie,
    //         onSuccess: () => {
    //             queryClient.invalidateQueries({ queryKey:['movie']})
    //         setName(""); setTelegramLink(""); setLoveCount(0); setReview(""); setCategory("");setImageUrl("")
    //     }

    //     }
    // )

    const updateMutation = useMutation({
      mutationFn: ({ id, movie }: { id: string; movie: MovieData }) => updateMovie(id, movie),
      onSuccess: () => queryClient.invalidateQueries({ queryKey: ['movie']})
    })

        const handleFileUpload = async(event) => {
            const file = event.target.files[0];

            if(!file) return;

            const data = new FormData();
            data.append("file",file);
            data.append("upload_preset", "movieUpload");
            data.append("cloud_name", "dbpwg8pei");

            try {
            const res = await fetch("https://api.cloudinary.com/v1_1/dbpwg8pei/image/upload", {
                method: "POST",
                body: data
            });
            const uploadImageUrl = await res.json();
            setImageUrl(uploadImageUrl.url);
            setNoImage(false);
        } catch (error) {
            console.error("Image upload failed", error);
        }
        }



const handleSubmit = () => {
    if (!id) return;
    updateMutation.mutate({
        id,
        movie: {
            name,
            movieUrl: telegramLink,
            loveCount,
            review,
            category,
            imageUrl
        }
    });
    navigate('/dashboard/movie-table')
}
    
    const handleCancel = () => {
        setName("");
        setTelegramLink("");
        setLoveCount(0);
        setReview("");
        setCategory("");
        setImageUrl("");
        setNoImage(true);
    }


  return (
    <div className='mt-5 md:ml-5' >
        <div className='flex'>
            <button style={linkStyle()} onClick={() => navigate(-1)} className='p-5 rounded-full cursor-pointer'><FaLongArrowAltLeft className='text-white font-bold'/></button>
            <p className='text-white font-serif font-bold text-3xl mt-5 ml-5'>Update Movie</p>
        </div>
        <div style={linkStyle()} className='mt-5 p-5 rounded-lg text-white font-serif font-semibold'>
                <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
                    <div className='my-8 border border-dashed flex flex-col justify-center items-center p-5 gap-5 rounded-lg'>
                                {
                                 noImage ? <IoCloudUploadOutline size={'70px'}/>: <IoCloudDoneOutline size={'70px'}/>
                                }
                                <input type="file" accept="image/*" onChange={handleFileUpload} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                            </div>
                            <div className='w-20 h-20 mb-10 '>
                                <label className='text-lg'>Image</label>
                                <img src={imageUrl} alt="image" className='w-full h-full' />
                            </div>
                            <div className="relative z-0 w-full  group">
                                <input type="text" value={ name } onChange={(e) => setName(e.target.value)} name="text" id="floating_email" className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " />
                                <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm text-white  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Name</label>
                            </div>
                            <div className="relative z-0 w-full  group">
                                <input type="text" value={telegramLink} onChange={(e) => setTelegramLink(e.target.value)} name="text" id="floating_email" className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " />
                                <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm text-white  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Telegram Link</label>
                            </div>
                            <div className="relative z-0 w-1/2  group">
                                <input type="number" value={loveCount} onChange={(e) => setLoveCount(Number(e.target.value))} name="text" id="floating_email" className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder="" />
                                <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm text-white  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Love count</label>
                            </div>
                            
                           <div>

<label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your message</label>
<textarea id="message" value={review} onChange={(e) => setReview(e.target.value)}  className="p-3 w-full h-50 border border-white rounded-lg bg-transparent" placeholder="Write your best review here..."></textarea>

                           </div>

                           <div className=''>
                                <label htmlFor="underline_select" className="sr-only">Underline select</label>
                                <select id="underline_select" value={category} onChange={(e) => setCategory(e.target.value)} className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-200 appearance-none  focus:outline-none focus:ring-0 focus:border-gray-200 peer">
                                    <option selected>Choose a category</option>
                                    {categories?.map((category, index) => (
                                        <option key={index} value={category.categoryName} className="text-black">{category.categoryName}</option>))}
                                </select>
                            </div>

                            
                                        <div className='flex gap-2 my-6'>
                                            <button type='submit' className='rounded-lg w-1/2 border cursor-pointer py-3 font-serif'>
                                Add
                            </button>
                            <button type='button' onClick={handleCancel} className='rounded-lg w-1/2 border cursor-pointer py-3 bg-red-500 text-white font-serif'>
                                Cancel
                            </button>
                                        </div>
                          
                </form>
            </div>
    </div>
  )
}

export default AddMovie