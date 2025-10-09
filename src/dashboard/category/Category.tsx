import React, { use, useEffect, useState } from 'react'
import { FaPlus } from "react-icons/fa";
import { Link } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { getCategory } from './service/getCategory';
import { columns } from './service/columns';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteCategory } from './service/deleteCategory';
import Loader from '../../components/Loader';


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
const Category: React.FC = () => {
     const [category, setCategory] = useState([]);
     const queryClient = useQueryClient();
    
      const handleDelete = (id: string) => {
        if(confirm("Are you sure to delete?")){
          deleteMutation.mutate(id)
        }
      }

      const deleteMutation = useMutation({
        mutationFn: deleteCategory,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['category']})
      })
  
      const { data: categories, isLoading } = useQuery({
        queryKey: ['category'],
        queryFn: getCategory
      })


    

  return (
    <div className='mt-5 ml-5' >
            <div className='flex justify-between items-center'>
                <p className='text-white font-serif font-bold text-3xl'>Category</p>
                <Link to="/dashboard/add-category">
                <button style={linkStyle("")} className='p-5 rounded-full'><FaPlus className='text-white font-bold'/></button></Link>
                
            </div>
            <div style={linkStyle("")} className='mt-5 p-5 rounded-lg text-white font-serif font-semibold'>
              {!isLoading ? <DataTable columns={columns(handleDelete)} data={categories} pagination striped/> : <Loader />}
            
            </div>
        </div>
  )
}

export default Category