import React from 'react'

import { FaPlus } from "react-icons/fa";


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

const DashboardSidebar: React.FC = () => {
  return (
    <div className='mt-5 md:ml-5' >
        <div className=''>
            <p className='text-white font-serif font-bold text-3xl text-center md:text-start'>Dashboard</p>
            
        </div>
        <div style={linkStyle("")} className='mt-5 p-5 rounded-lg text-white font-serif font-semibold'>
          <h1 className='text-center my-6
          '>Welcome to My dashboard</h1>
          <div className='md:flex gap-5'>
          <div  className='md:w-1/2 h-50 border rounded-lg w-full mb-5 md:mb-0'>

            </div>
            <div className='md:w-1/2 h-50 border rounded-lg w-full'>

            </div>
          </div>
          <div className='w-full h-100 border rounded-lg mt-5'>

          </div>
            
        </div>
    </div>
  )
}

export default DashboardSidebar