import React from 'react'
import Slider from '../components/Slider'
import Movie from './Movie'
import TopMovies from '../components/TopMovies'
import Footer from '../components/Footer'

const Home: React.FC = () => {
  return (
    <div>
       
        <TopMovies />
         {/* <Slider /> */}
        <Movie />
        <Footer />
    </div>
  )
}

export default Home