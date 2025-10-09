import React from "react";
import SuggestMovie from "./SuggestMovie";
import { useParams } from "react-router-dom";
import { DB_CONSTANT } from "../constants/dbconstant";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { AiFillDislike } from "react-icons/ai";
import { getMovie } from "../dashboard/movie/service/getMovie";
import { useQuery } from "@tanstack/react-query";
import Loader from "../components/Loader";



const MovieDetail: React.FC = () => {
  const { id } = useParams();
  console.log(id);
  // const movie = DB_CONSTANT.find(m => String(m.id) === id);

  // if (!movie) {
  //   return <h2 className="text-center mt-10 text-white h-screen text-2xl">Movie not found</h2>;
  // }

   const { data: movies, isLoading } = useQuery({
    queryKey: ["movie"],
    queryFn: getMovie
  })

  const movieDetail = movies?.find((m) => m._id == id);

 


  return (
    <div className="w-[100%] md:max-w-7xl mx-auto mt-10 h-full ">
      {!isLoading ? <div className="">
        <div className="w-[90%] mx-auto pb-5 flex gap-4">
          <div className=" h-auto object-cover aspect-w-2 aspect-h-3">
            <img
              src={
                // "https://placehold.co/400x600/3d5885/ffffff?text=Movie+Poster"
                movieDetail.imageUrl
              }
              alt="image"
              className="w-full h-auto object-cover aspect-w-2 aspect-h-3"
             />
          </div>

          <div className=" flex  flex-col justify-between">
            <h1 className="text-2xl font-bold text-white mt-5 font-serif">
              {movieDetail.name}
            </h1>
            <div className="mb-3">
              <div className="flex gap-3">
                <button className="flex items-center gap-2 text-red-500">
                  <FaHeart />
                  {/* <FaHeart className='text-red-500'/>  ကြိုက်လို့နှိပ်ရင် full heart ပြောင်းမယ် */}
                </button>
                <span className="text-white">{movieDetail.loveCount}</span>
                 <button className="flex items-center gap-2 text-blue-900">
                <AiFillDislike />
                {/* <FaHeart className='text-red-500'/>  ကြိုက်လို့နှိပ်ရင် full heart ပြောင်းမယ် */}
              </button>
              </div>
              

             
              
            </div>
          </div>
        </div>
        <div className="border border-b-white w-[95%] mx-auto"></div>
        <div className="mt-5 w-[90%] mx-auto">
          <p className="text-white font-bold text-2xl font-serif">Review</p>
          <p className="text-white mt-3">
            {movieDetail.review}
          </p>
          <div className="mt-5">
            <p className="text-white font-bold text-2xl font-serif">
              Download Link
            </p>
            <ul className="text-white">
              <li>{movieDetail.movieUrl}</li>
              <li>link 1</li>
              <li>link 1</li>
              <li>link 1</li>
            </ul>
          </div>
        </div>
      </div> : <Loader /> }
      
      <SuggestMovie />
    </div>
  );
};

export default MovieDetail;
