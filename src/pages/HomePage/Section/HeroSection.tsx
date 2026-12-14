import React from "react";
import { slideData } from "../../../util/heroSlider";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Button } from "../../../components/Button";
import { FaArrowRight } from "react-icons/fa";

export interface HeroSliderProps {
  Infinite?: boolean;
  Speed?: number;
  Fade?: boolean;
  Autoplay?: boolean;
  Arrows?: boolean;
  AutoplaySpeed?: number;
  Dots?: boolean;
}

const HeroSlider: React.FC<HeroSliderProps> = () => {
  const heroSettings = {
    infinite: true,
    speed: 1000,
    fade: true,
    autoplay: true,
    arrows: false,
    autoplaySpeed: 5000,
    dots: true,
  };
  

  return (
    <div className="relative">
      <Slider {...heroSettings}>
        {slideData.map((slide, i) => (
          <div key={i}>
            <section
              id="home"
              aria-label={slide.title}
              className="
                h-[85vh] lg:h-screen
                flex items-end lg:justify-start
                px-4 sm:px-6 md:px-20
                text-white bg-cover bg-center
                pb-24 lg:pb-[7.3em] lg:pl-[7em]
              "
              style={{
                backgroundImage: `linear-gradient( #294d5885, #294d5885), url(${slide.img})`,
              }}
            >
              <div className="hero-text lg:max-w-[700px] pr-[1em] lg:pr-0 space-y-4 sm:space-y-6 animate-fade-in-up">
                
                {/* Title */}
                <h1 className="text-4xl lg:text-[64px] font-black tracking-wide leading-tight lg:leading-[70px]">
                  <span className="text-[#88CA4E] font-black ">{slide.span}</span>
                  <br className="" />
                  {slide.title}
                </h1>

                {/* Subtitle */}
                <p className=" text-lg lg:text-[20px] text-[#F5F5F5] lg:leading-6 leading-6 font-medium max-w-xl">
                  {slide.description}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-6 sm:gap-10"> 
                 <a href="#choose-path"  className=" border-[#88CA4E] border-[3px] text-[#88CA4E] hover:bg-white  hover:border-[#294D58] hover:text-[#294D58] lg:w-auto w-full nflex flex-col justify-center items-center  rounded-[10px]">
                   <Button
                    text="Learn More"
                    className=" lg:w-auto w-full nflex flex-col justify-center items-center  "
                  />
                 </a>
                   <Button
                    text={
                      <span className="flex items-center gap-2   ">
                        Get Started
                        <FaArrowRight />
                      </span>
                    }
                    className="lg:inline-block lg:w-auto w-full bg-[#88CA4E] text-[#294D58] flex flex-col justify-center items-center"
                  />
                </div>
              </div>
            </section>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HeroSlider;
