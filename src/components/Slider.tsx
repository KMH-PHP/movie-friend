import React from 'react'
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { nowandever,demonslayer,batman } from '../assets/slider/constant';

const images = [ nowandever, demonslayer, batman ]

const Slider: React.FC = () => {
  return (
    <div className='md:max-w-7xl w-[90%] mx-auto mt-10 '>
         <Carousel  infiniteLoop showArrows={false} showIndicators={true} showThumbs={false}   interval={3000} transitionTime={1000} swipeable autoPlay={true} showStatus={false} >
                {images.map((i, index) => (
                    <div className='' key={index}>
                        <img key={index} src={i} alt='image' className='w-full max-w-[400px] aspect-[2/2] rounded-xl'/>
                    </div>
                ))}
                
            </Carousel>
    </div>
  )
}

export default Slider