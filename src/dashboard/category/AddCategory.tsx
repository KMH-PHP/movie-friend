import React from 'react'
import { useState } from 'react'
import { FaLongArrowAltLeft } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { postCategory } from './service/postCategory';
import { useMutation, useQueryClient } from '@tanstack/react-query';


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

const AddCategory: React.FC = () => {
     const navigate = useNavigate();
     const queryClient = useQueryClient();

     const [cateName, setCateName ] = useState<string>("");
     

     const addMutation = useMutation({
        mutationFn: postCategory,
        onSuccess: () => {queryClient.invalidateQueries({ queryKey: ['category']})
                                setCateName("")}

     })

    console.log(cateName)

  return (
    <div className='mt-5 ml-5' >
            <div className='flex'>
                        <button style
                        ={linkStyle()} onClick={() => navigate(-1)} className='p-5 rounded-full cursor-pointer'><FaLongArrowAltLeft className='text-white font-bold'/></button>
                        <p className='text-white font-serif font-bold text-3xl mt-5 ml-5'>Add Category</p>
                    </div>
                    <div className='w-1/2  rounded-xl mt-5 p-5' style={linkStyle()} >
                    <form onSubmit={(e) => {
                        e.preventDefault()
                        if(cateName.trim()) {
                          addMutation.mutate( cateName )}
                    }}>
                        <div className="relative z-0 w-full mb-4 group">
                                <input type="text" value={cateName} onChange={(e) => setCateName(e.target.value)} name="text" id="floating_email" className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " />
                                <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm text-white  duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Name</label>
                            </div>
                             <div className='flex gap-5 justify-end'>
                         <button type="submit" style={linkStyle()} className='p-5 rounded-full cursor-pointer hover:bg-green-600'>Add</button>
                         <button  type="reset" style={linkStyle()} onClick={() => setCateName("")} className='p-5 rounded-full cursor-pointer'>Cancel</button>
                    </div>
                    </form>
                         
                    </div>
                   
                   

        </div>
  )
}

export default AddCategory