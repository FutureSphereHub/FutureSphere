import React from "react"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
 

import logo1 from "../../../assets/ss-logo.webp"
import logo2 from "../../../assets/giz-logo.webp"
import logo3 from "../../../assets/dtc-logo.webp"
import logo4 from "../../../assets/ssean-logo.webp"


export interface HeroSliderProps {
  Infinite?: boolean;
  Speed?: number;
  Fade?: boolean;
  Autoplay?: boolean;
  Arrows?: boolean;
  AutoplaySpeed?: number;
  Dots?: boolean; 
} 

  const carouselSettings = {
    infinite: true,
    speed: 600,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 4000,
    dots: true,
    slidesToShow: 4,
    // slidesToScroll: 4,
    responsive: [
      // { breakpoint: 1224, settings: { slidesToShow: 4 }},
      { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1, }},
    ]
  };

  const carouselSettingsMobile = {
     infinite: true,
    speed: 600,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 4000,
    dots: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      // { breakpoint: 1224, settings: { slidesToShow: 4 }},
      { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1, }},
    ]
  }

const Partners: React.FC = () => {
  const logos = [logo1, logo2, logo3, logo4]  

  return (
    <div className="">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-[#294D58]">Our Partners</h2>
        <p className="text-gray-600 mt-2 mb-4">
          We collaborate with amazing companies and organizations
        </p>

        {/* Desktop View */}

       <div className="lg:block hidden mx-auto">
        <Slider {...carouselSettings}> 
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 bg-white rounded-xl  hover:scale-105 transition-transform duration-300"
            >
              <img
                src={logo}
                alt={`Partner ${index + 1}`}
                className="max-h-24 object-contain "
              />
            </div>
          ))} 
       </Slider>
       </div>

            {/* mobile view  */}
       <div className="block lg:hidden">
        <Slider {...carouselSettingsMobile}> 
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 bg-white rounded-xl  hover:scale-105 transition-transform duration-300"
            >
              <img
                src={logo}
                alt={`Partner ${index + 1}`}
                className="h-[150px] w-full object-contain "
              />
            </div>
          ))} 
       </Slider>
       </div>

        
      </div>
    </div>
  )
}

export default Partners
