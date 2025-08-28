import React from 'react'
import SuggestMovie from './SuggestMovie'
import { useParams } from 'react-router-dom';
import { DB_CONSTANT } from '../constants/dbconstant';

const MovieDetail:React.FC = () => {
  const { id } = useParams();
  console.log(id);
  // const movie = DB_CONSTANT.find(m => String(m.id) === id);

  // if (!movie) {
  //   return <h2 className="text-center mt-10 text-white h-screen text-2xl">Movie not found</h2>;
  // }

  return (
    <div className='w-[95%] md:max-w-7xl mx-auto mt-10 h-full '>
      <div className=''>
        <div className='w-[90%] mx-auto pb-5 flex gap-4'>

          <div className='w-[100px] md:w-[150px] lg:w-[200px]'>
             <img src={'https://placehold.co/400x600/3d5885/ffffff?text=Movie+Poster'} alt="image" className='w-full h-auto object-cover aspect-w-2 aspect-h-3'/>
          </div>
           
            <div className=' flex  flex-col justify-between' >
                <h1 className='text-2xl font-bold text-white mt-5 font-serif'>Movie Title</h1>
                <div className='mb-3'>
                 <p className='text-white'>Popular: 10k</p>
                <p className='text-white'>Dislike: 0</p>
                </div>
                
               
            </div>
            
           
        </div>
        <div className='border border-b-white '>

            </div>
        <div className='mt-5 w-[90%] mx-auto'>
        <p className='text-white font-bold text-2xl font-serif'>Review</p>
        <p className='text-white mt-3'>This is the movie description. It provides an overview of the movie's plot, characters, and key themes. The description should be engaging and informative, enticing viewers to watch the movie.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
        <div className='mt-5'>
            <p className='text-white font-bold text-2xl font-serif'>Download Link</p>
            <ul className='text-white'>
              <li>link 1</li>
              <li>link 1</li>
              <li>link 1</li>
              <li>link 1</li>
            </ul>
        </div>
        </div>
        
      </div>
      <SuggestMovie /> 
        
       
    </div>
  )
}

export default MovieDetail