import React, { useEffect } from "react";
import { DB_CONSTANT } from "../constants/dbconstant";

import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { AiOutlineDislike } from "react-icons/ai";
import { AiFillDislike } from "react-icons/ai";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getMovie } from "../dashboard/movie/service/getMovie";
import Loader from "../components/Loader";
import { useSelector } from "react-redux";
import { useBearStore } from "../store/store";

const Movie: React.FC = () => {

  const { selectedCategories } = useBearStore(state => state)
  console.log(selectedCategories, "selectedcategory")

  

  const { data: movies, isLoading } = useQuery({
    queryKey: ["movie"],
    queryFn: getMovie
  })

  //const filterCategory = movies?.filter((m) => selectedCategories.includes(m.category))
    //console.log(filterCategory, "filterCategory")


//   useEffect(() => {
//     if(movies){
//   const sortData = [...movies]?.reverse().slice(0, 20);
//   setSmovie(sortData)
//   //console.log(sortData.find((i) => i.disLiked == "isDisLiked", "Like"));
//   console.log(movies)
// }z
//   },[])

const sortData = movies ? [...movies].sort((a, b) => {
      const aSelected = selectedCategories.includes(a.category);
      const bSelected = selectedCategories.includes(b.category);

      if (aSelected && !bSelected) return -1; // a ကိုအရှေ့ဆုံး
      if (!aSelected && bSelected) return 1;  // b ကိုအရှေ့ဆုံး
      return 0; // တူရင် မပြောင်းဘူး
    }).slice(0, 20) : [];
//console.log(sortData, "sortData")

// setSmovie(sortData)



  
  return (
    <div className="w-[90%] md:max-w-7xl mx-auto mt-10">
      <div className="flex items-center">
        <div className=" bg-blue-600 p-5 rounded-tl-xl"></div>
        <h1 className="font-semibold font-serif  py-2 bg-white w-[200px] rounded-br-xl pl-2">
          Movies
        </h1>
      </div>
      {!isLoading ? <div className="py-10">
        <div className="grid lg:grid-cols-6 md:grid-cols-4 gap-2 grid-cols-3">
          {movies ? sortData.map((movie, index) => (
            <Link
              to={`/movie-detail/${movie._id}`}
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105"
            >
              <figure className='relative'>
             
                                     <img src={movie.imageUrl} alt={movie.name} className='h-48 w-full object-cover md:h-full md:w-38'/>
                                     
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
          )) : ""}
        </div>
      </div>: <Loader />}
      
    </div>
  );
};

export default Movie;
