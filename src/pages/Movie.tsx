import React from 'react'
import { DB_CONSTANT } from '../constants/dbconstant'

import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { AiOutlineDislike } from "react-icons/ai";
import { AiFillDislike } from "react-icons/ai";
import { Link } from 'react-router-dom';


const Movie: React.FC = () => {

    const [isLike, setIsLike] = React.useState(false);
    const [isDisliked, setIsDisliked] = React.useState(false);

    const sortData = [...DB_CONSTANT].reverse().slice(0, 20);
    console.log(sortData.find(i  => i.disLiked == "isDisLiked", "Like"));
  return (
    <div className='w-[95%] md:max-w-7xl mx-auto mt-10'>
        <div className='flex items-center'>
            <div className=' bg-blue-600 p-5 rounded-tl-xl'>
            </div>
            <h1 className='font-semibold font-serif  py-2 bg-white w-[200px] rounded-br-xl pl-2'>Movies</h1>
        </div>
        <div className='py-10'>
            <div className='grid lg:grid-cols-6 md:grid-cols-4 gap-4 grid-cols-2'>
                {sortData.map((movie, index) => (
                    <Link  to={`/movie-detail/${movie.id}`} key={index} className='bg-white rounded-lg shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105'>
                        <img src={'https://placehold.co/400x600/3d5885/ffffff?text=Movie+Poster'} alt={movie.title} className='w-full h-auto object-cover aspect-w-2 aspect-h-3'/>
                        <div className='p-4'>
                            <h2 className='text-lg font-semibold mb-2 truncate line-clamp-2'>{movie.title}</h2>
                           <div className='flex  items-center gap-3'>
                                                           <button className='flex items-center gap-2 text-red-500'>{movie.liked === "isLiked" ? <FaHeart className='text-red-500'/> : < FaRegHeart/>  }
                                                           {/* <FaHeart className='text-red-500'/>  ကြိုက်လို့နှိပ်ရင် full heart ပြောင်းမယ် */}
                                                            </button>
                                                            <p>{movie.love_count}</p>
                                                           <button className='flex items-center gap-2 text-blue-900'>{movie.disLiked === "isDisLiked" ? <AiFillDislike className='text-blue-900'/> : <AiOutlineDislike className='text-blue-900'/>}
                                                           {/* <FaHeart className='text-red-500'/>  ကြိုက်လို့နှိပ်ရင် full heart ပြောင်းမယ် */}
                                                            </button>
                                                            <p>{movie.love_count}</p>
                                                           
                                                       </div>
                        </div>
                    </Link  >
                ))}
            </div>
        </div>
        
    </div>
  )
}

export default Movie