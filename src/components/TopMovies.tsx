import React from 'react'
import  { DB_CONSTANT }  from '../constants/dbconstant';

import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { AiOutlineDislike } from "react-icons/ai";
import { AiFillDislike } from "react-icons/ai";

import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getMovie } from '../dashboard/movie/service/getMovie';
import Loader from './Loader';



const TopMovies: React.FC = () => {

    const { data: movies, isLoading } = useQuery({
        queryKey: ['movie'],
        queryFn: getMovie
    })


    console.log(movies, "topmovie");
    const sortData = movies ? [...movies]?.sort((a, b) => b.loveCount - a.loveCount).slice(0, 6) : [];
     
  return (
    <div className='w-[90%] md:max-w-7xl mx-auto mt-10 '>
        <div className='flex items-center'>
            <div className=' bg-blue-600 p-5 h-full rounded-tl-xl'>
            </div>
            <h1 className='font-semibold font-serif py-2 bg-white w-[200px] rounded-br-xl pl-2'>Top Movies</h1>
        </div>
        <div className='mt-10 '>
            {!isLoading ?  <div className='grid lg:grid-cols-6 md:grid-cols-4 grid-cols-3 gap-2'>
                {movies ? sortData.map((movie, index) => (
                    <Link to={`/movie-detail/${movie._id}`} key={index} className='bg-white rounded-xl shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105  h-48 w-full object-cover md:h-full md:w-38'>
                        <figure className='relative'>

                        <img src={movie.imageUrl} alt={movie.name} className='w-full h-full '/>
                        
                             <figcaption className=' '>
                           
                           <div className='absolute text-white w-full bottom-0 right-0 px-2 flex gap-2 font-serif items-center justify-between'>
                             <h2 className='text-lg font-semibold mb-2 truncate line-clamp-2'>{movie.name}</h2>
                             <div className='flex gap-2'>
                                <button className=' text-red-500'><FaHeart />
                                {/* <FaHeart className='text-red-500'/>  ကြိုက်လို့နှိပ်ရင် full heart ပြောင်းမယ် */}
                                 </button>
                                 <p>{movie.loveCount}</p>
                             </div>
                            
                           </div>
                                
                               
                                
                            </figcaption>
                            
                        </figure>
                        
                    </Link>
                )) : []}
            </div>: <Loader />}
           
        </div>
    </div>
  )
}

export default TopMovies