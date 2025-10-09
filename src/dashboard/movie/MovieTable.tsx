import React, { useEffect, useState } from 'react'
import { FaPlus } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { getMovie} from "./service/getMovie";
import { columns } from './service/columns';

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteMovie } from './service/deleteMovie';
import { updateMovie } from './service/updateMovie';
import Loader from '../../components/Loader';
import { useBearStore } from '../../store/store';


const linkStyle = ( path: string) => ({
    background: 'rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    fontWeight: location.pathname === path ? 'bold' : 'normal',
        color: location.pathname === path ? 'blue' : 'white',
        textDecoration: 'none',
        fontSize: '25px',
        fontFamily: 'ui-serif',
})


const MovieTable : React.FC = () => {

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: movies, isLoading } = useQuery({
    queryKey: ['movies'],
    queryFn: getMovie
  })

  // const deleteMutation = useMutation({
  //   mutationFn: delete
  // })

      const {bears, increase} = useBearStore(state => state)
  

const deleteMutation = useMutation({
  mutationFn: deleteMovie,
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['movie']})
})

// const updateMutation = useMutation({
//   mutationFn: ({ id, movie }: { id: string; movie: MovieData }) => updateMovie(id, movie),
//   onSuccess: () => queryClient.invalidateQueries({ queryKey: ['movie']})
// })

  const handleDelete = (id: string) => {
    if(confirm("Are you sure to delete?")){
          deleteMutation.mutate(id)
        }
  }

  // useEffect(() => {
  //   const fetchMovies = async () => {
  //     try {
  //       const data = await getMovie();
  //       setMovie(data); 
  //     } catch (error) {
  //       console.error('Movie fetch error.. ', error)
  //     }
  //   };

  //   fetchMovies();
  // }, []);

  const handleUpdate = (id: string) => {
    navigate(`/dashboard/update-movie/${id}`)
  }


  return (
    <div className='mt-5 ml-5' >
            <div className='flex justify-between items-center'>
                <p className='text-white font-serif font-bold text-3xl'>Movies</p>
                <Link to="/dashboard/add-movie">
                <button style={linkStyle("")} className='p-5 rounded-full'><FaPlus className='text-white font-bold'/></button></Link>
                
            </div>
            <div style={linkStyle("")} className='mt-5 p-5 rounded-lg text-white font-serif font-semibold'>
              {!isLoading ? <DataTable columns={columns(handleDelete, handleUpdate)} data={movies} pagination striped/> : <Loader />}
            
            </div>
        </div>
  )
}

export default MovieTable