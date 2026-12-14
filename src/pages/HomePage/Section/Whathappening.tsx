import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaUser } from 'react-icons/fa'
import img1  from '../../../../public/digiGrowAi.webp'
import img2 from '../../../assets/iwd.webp'
import img3 from '../../../assets/event1.webp'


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
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 }},
      { breakpoint: 640, settings: { slidesToShow: 1 }},
    ]
  };

export const Whathappening: React.FC<HeroSliderProps> = () => {
  const content = [
     {
      id: 1,
      title: 'DigiGrow',
      desc: '"DigiGrow AI & Digital Skills for Small Businesses" is a hands-on event designed to empower entrepreneurs and small business owners with the latest tools and strategies in artificial intelligence and digital technology. Attendees will learn practical skills to optimize operations, improve marketing, and leverage AI-driven solutions to grow their business efficiently. Whether you’re just starting out or looking to scale, this event provides actionable insights and expert guidance to help your business thrive in the digital age.',
      locationIcon: 'Location',
      Address: 'Virtual',
      dateIcon: 'Start Date',
      date: '27th January, 2026',
      durationIcon: 'Duration',
      duration: '4 weeks',
      agerangeIcon: 'Age Range',
      ageRange: '25 - 80 years',
      cta: 'Enroll Now',
      img: img1
    },
    {
  id: 2,
  title: "International Women’s Day 2026",
  desc: "Join us for a powerful celebration of women, purpose, and impact. The 2026 International Women’s Day program, themed “Give to Gain,” focuses on empowerment, generosity, leadership, and growth—reminding us that when women give their time, skills, and support, everyone rises. Expect inspiration, connection, and meaningful conversations.",
  locationIcon: "Location",
  Address: "Virtual",
  dateIcon: "Event Date",
  date: "8th March, 2026",
  durationIcon: "Duration",
  duration: "One Day Event",
  agerangeIcon: "Target Audience",
  ageRange: "All Women & Allies",
  cta: "Register Now",
  img: img2
},
    {
  id: 3,
  title: "Tech Bootcamp",
  desc: "An intensive, hands-on technology bootcamp designed for kids and teens to learn practical digital skills. Participants will explore coding, problem-solving, and basic tech concepts in a fun, supportive environment that builds creativity, confidence, and future-ready skills.",
  locationIcon: "Location",
  Address: "FutureSphere Hub",
  dateIcon: "Start Date",
  date: "18th January, 2026",
  durationIcon: "Duration",
  duration: "3 Wemonthek",
  agerangeIcon: "Age Range",
  ageRange: "10 – 95 Years",
  cta: "Register Now",
  img: img3
}
  ]

  

  return (
    <section className="px-6 lg:px-32 py-12">
      
      {/* Section Title */}
      <h3 className="text-4xl text-center font-bold bg-linear-to-b from-[#016B83] to-[#00181D] bg-clip-text text-transparent mb-10 lg:mb-[2em]">
        What’s Happening
      </h3>

      {/* Events */}
      <Slider {...carouselSettings}>
        {content.map((item) => (
      <div> 
          <div
            key={item.id}
            className="bg-white rounded-xl flex flex-col md:flex-row items-center justify-center overflow-hidden lg:gap-16"
          >

                {/* Left Content */}
                <div className="p-6 flex  justify-between md:w-1/2">
                  
                  <div>
                    <h3 className="font-semibold text-[#333333] mb-4">
                      {item.title}
                    </h3>

                    <p className="text-[#333333] text-[18px] mb-6">
                      {item.desc}
                    </p>

                    {/* Details List */}
                  {/* Details List */}
                    <ul className="space-y-4 my-8">

            {/* Location */}
            <li className="flex items-center justify-between gap-3">
              <FaMapMarkerAlt className="text-[#88CA4E] text-lg" />

              <div className="flex flex-col lg:flex-row    w-full">
                <p className="text-lg font-medium text-[#333333]">{item.locationIcon}</p>
                <p className="text-lg font-medium text-[#333333] lg:ml-[8em] ">{item.Address}</p>
              </div>
            </li>

            {/* Date */}
            <li className="flex items-start gap-3">
              <FaCalendarAlt className="text-[#88CA4E] text-lg" />

              <div className="flex flex-col md:flex-row  w-full">
                <p className="text-lg font-medium text-[#333333]">{item.dateIcon}</p>
                <p className="text-lg font-medium text-[#333333] lg:ml-[7.40em] ">{item.date}</p>
              </div>
            </li>

        {/* Duration */}
        <li className="flex items-start gap-3">
          <FaClock className="text-[#88CA4E] text-lg" />

          <div className="flex flex-col md:flex-row w-full">
            <p className="text-lg font-medium text-[#333333]">{item.durationIcon}</p>
            <p className="text-lg font-medium text-[#333333] lg:ml-[8em] ">{item.duration}</p>
          </div>
        </li>

        {/* Age Range */}
        <li className="flex items-start gap-3">
          <FaUser className="text-[#88CA4E] text-lg" />

          <div className="flex flex-col md:flex-row md:justify- w-full">
            <p className="text-lg font-medium text-[#333333]">{item.agerangeIcon}</p>
            <p className="text-lg font-medium text-[#333333] lg:ml-[7em] ">{item.ageRange}</p>
          </div>
        </li>

            </ul>

                        {/* Button */}
                    <button className="mt-6 bg-[#88CA4E] text-[#294D58]   transition px-10 py-3 rounded-lg text-lg font-bold w-fit">
                      {item.cta}
                    </button>
                    </div>

                  
                  </div>

                  {/* Right Image */}
                  <div className="md:w-[40%] flex justify-end items-end">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-[578px] rounded-[50px] object-contain shadow-[0px_4px_4px_0px #00000040]" 
                    />
                  </div>

                </div> 
      </div>
         ))}
      </Slider>
    </section>
  )
}
