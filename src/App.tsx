import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Genre from './pages/Genre'
import Movie from './pages/Movie'
import MovieDetail from './pages/MovieDetail'


const App = () => {
  return ( 
<div className='bg-linear-[#081c3d_5%,#081c3d_60%] '>
    <Header />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/genre' element={<Genre />} />
      <Route path='/movie' element={<Movie />} />
      <Route path='/movie-detail/:id' element={<MovieDetail />} />
    </Routes>
</div>  )
}

export default App