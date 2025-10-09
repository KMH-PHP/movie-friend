import React from 'react'
import { Routes, Route, Outlet, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Genre from './pages/Genre'
import Movie from './pages/Movie'
import MovieDetail from './pages/MovieDetail'
import DashboardHeader from './dashboard/DashboardHeader'
import Dashboard from './dashboard/Dashboard'
import DashboardSidebar from './dashboard/DashboardSidebar'
import MovieTable from './dashboard/movie/MovieTable'
import AddMovie from './dashboard/movie/AddMovie'
import Login from './auth/Login'
import Category from './dashboard/category/Category'
import AddCategory from './dashboard/category/AddCategory'

import UpdateMovie from './dashboard/movie/UpdateMovie'

const MainLayout: React.FC = () => {
  return (
    <div>
      <Header />
      <Outlet />
    </div>
  )
}



const App = () => {
  

  return ( 
<div className='bg-linear-[#081c3d_5%,#081c3d_60%] '>
   
    <Routes>
      <Route element={<MainLayout />} >
      <Route path='/' element={<Home />} />
      <Route path='/genre' element={<Genre />} />
      <Route path='/movie' element={<Movie />} />
      <Route path='/movie-detail/:id' element={<MovieDetail />} />
       <Route path="/login" element={<Login />} />
      </Route>

      <Route path="/dashboard" element={<Dashboard />} >
        <Route  index element={<DashboardSidebar />} />
        <Route path="movie-table" element={<MovieTable />} />
        <Route path="add-movie" element={<AddMovie />} />
        <Route path="update-movie/:id" element={<UpdateMovie />} />
        <Route path="movie-category" element={<Category />} />
        <Route path="add-category" element={<AddCategory />} />
       
      </Route>
    </Routes>
</div>  )
}

export default App