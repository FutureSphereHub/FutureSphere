import React from 'react'
import { Card } from '../../../components/Card'
import img1 from '../../../assets/digi-skil.webp'
import img2 from '../../../assets/incubation.webp'
import img3 from '../../../assets/sme.webp'
import img4 from '../../../assets/dedicatedDesk.webp' 



export const ChoosePath:React.FC = () => {
  const cardData = [
    {id: 1, 
    img: img1, 
    title: 'Digital Skills Training', 
    desc: 'Build in-demand digital skills through hands-on training programs designed for entrepreneurs, professionals, and young talents.',
    buttonText: 'Enroll Now',
    classname: 'hover:bg-[#88CA4E] border border-[#88CA4E] cursor-pointer p-6 shadow-[0px_2px_4px_0px_#00000040]',
    url: '/digital-skill',
    cardPath: '/digital-skill'
  },
   {id: 2, 
    img: img2, 
    title: 'Startup Incubation', 
    desc: 'Get access to mentorship, resources, guidance, and a supportive community to help you validate, build, and grow your startup from concept to market.',
    buttonText: 'Enroll Now',
        classname: 'border border-[#88CA4E] hover:bg-[#88CA4E]  cursor-pointer p-6 shadow-[0px_2px_4px_0px_#00000040]',
         url: '/startup-incubation',
    cardPath: '/startup-incubation'
  },
   {id: 3, 
    img: img3, 
    title: 'MSME Digitalisation', 
    desc: 'We help micro, small, and medium enterprises adopt digital tools that streamline operations and increase visibility.',
    buttonText: 'Book a Consultation',
        classname: 'border border-[#88CA4E] hover:bg-[#88CA4E]  cursor-pointer p-6 shadow-[0px_2px_4px_0px_#00000040]',
         url: '/msme-digital',
    cardPath: '/msme-digital'
      
  },
   {id: 4, 
    img: img4, 
    title: 'Office Spaces', 
    desc: 'Access flexible and well-equipped workspaces designed for productivity, collaboration, and innovation.',
    buttonText: 'Book Now',
        classname: 'border border-[#88CA4E] hover:bg-[#88CA4E]  cursor-pointer p-6 shadow-[0px_2px_4px_0px_#00000040]',
        url: '/office-space',
        cardPath: '/office-space'
  },
  ]
  return (
    <section  id='choose-path' className=' flex flex-col justify-center items-center lg:my-[4em] my-6 lg:px-[7em]'>
        <h3 className=' bg-linear-to-b from-[#016B83] to-[#00181D] bg-clip-text  text-transparent mb-2.5'>Choose your Path</h3>
        <h5 className='text-[#333333] text-lg mb-10 font-semibold'>Our Services</h5>

        {/* card container  */}

        <div className='grid lg:grid-cols-2 justify-center items-center lg:space-x-6 gap-y-6 p-2'>
          {
             cardData.map((item) => (
              <div key={item.id}  className='rounded-4xl'>
                  <Card 
                  image={item.img}
                  cardTitle={item.title}
                  text={item.buttonText}
                  cardDesc={item.desc}
                  className={item.classname}
                  btnClassname=''
                  cardClass="rounded-4xl"
                  urlPath={item.url}
                  urlCardpath={item.cardPath}
                  />
              </div>
             ))
          }
        </div>
    </section>
  )
}
