import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FiSend } from "react-icons/fi"; 
import logo from "../../../assets/future-sphere-logo.webp"
import { Link } from "react-router-dom";  
import "react-toastify/dist/ReactToastify.css"

import { toast } from "react-toastify";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  // const handleSubmit = async (e: React.FormEvent) => {
  //     e.preventDefault();

  //     setLoading(true);


  //    try {
  //     const response = await fetch('https://future-shpere-backend.vercel.app/api/contact', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify({ 
  //         email, 
  //       }),
  //     })

  //     const data = await response.json()

  //     if (response.ok) {
  //       toast.success('Message sent successfully!')
  //       setEmail('') 
  //     } else {
  //      toast.error(data.message || 'Something went wrong')
  //     }
  //   } catch (error) {
  //     toast.error('Unable to send message. Please try again later.')
  //   } finally {
  //     setLoading(false)
  //   }
  // }




   const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
  
    try {
      const formData = new FormData(); 
      formData.append("email", email); 
  
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzlv9uvQMIWZYyWX5rDsAezg8H1dxfdP0lu7j-BZTLUXft5LuVoFARcQ-fT1P0n6Ek/exec",
        {
          method: "POST",
          body: formData, 
        }
      );
  
      const data = await response.json();
  
      if (data.result === "success") {
        toast.success("Message sent successfully!"); 
        setEmail(""); 
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      toast.error("Unable to send message");
    } finally {
      setLoading(false);
    }
  };
  return (
    <footer
      className="text-[#f5f5f5] px-6 lg:px-32 py-12"
      style={{
        background: " linear-gradient(279.33deg, #88CA4E 35.78%, rgba(69, 155, 105, 0.8) 69.08%, rgba(72, 157, 103, 0.9) 81.2%, #294D58 94.18%)"

      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 justify-center items-center">

        {/* Logo + Text */}
        <div>
             <a href="/">
       <img src={logo} alt="" />
     </a>

          <p className="max-w-sm">
            Futuresphere Business & Innovation Hub helps individuals, startups,
            and MSMEs gain the skills, tools, and community they need to thrive
            in today’s digital economy.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-[20px] font-bold mb-6 bg-linear-to-b from-[#016B83] to-[#00181D] bg-clip-text  text-transparent ">Services</h4>
          <ul className="space-y-2 text-[#f5f5f5] font-medium">
            <li>Digital Skills Training</li>
            <li>Start Up Incubation</li>
            <li>MSME Digitalisation</li>
            <li>
              <Link to="/office-space" className="hover:underline">
                Spaces
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
         <h4 className="text-[20px] font-bold mb-6 bg-linear-to-b from-[#016B83] to-[#00181D] bg-clip-text  text-transparent "> Contact Us</h4>
          <p className="mb-2 text-[#f5f5f5] font-medium">Call: <br /> +234 805 514 4776</p>
          <p className="text-[#f5f5f5] font-medium">Email:  <br /> help@futuresphere.com</p>
        </div>

        {/* Newsletter */}
        <div>
         <h4 className="text-[20px] font-bold mb-6 bg-linear-to-b from-[#016B83] to-[#00181D] bg-clip-text  text-transparent "> Be the first to hear of our news</h4>

          {/* Input + Send Icon */}
          <form className="relative w-full" onSubmit={handleSubmit}>
           

            <input
              type="email"
              placeholder="Enter Email"
              className="w-full p-3 pl-10 rounded-md text-[#333] focus:outline-none border border-white text-[#f5f5f5]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button  className={` h-[46px] w-[50px] cursor-pointer absolute right-0 top-1/2 -translate-y-1/2 flex justify-center items-center  ${loading ? 'animate-spin hover:scale-0' : ''} `}
            
            style={{background: "linear-gradient(180deg, #016B83 0%, #00181D 100%)"}}>
               <FiSend className="text-[#f5f5f5] text-lg text-[#f5f5f5] " />  
            </button>
             
          </form>

          {/* Social Icons */}
          <div className="flex gap-4 mt-5">
            <a href="https://www.facebook.com/share/1LGnnyNW44/?mibextid=wwXIfr" className="p-2 bg-[#294D58] rounded-[10px] hover:bg-white/30 transition">
              <FaFacebookF className="text-[#88CA4E]"  size={18} />
            </a>
            <a href="#" className="p-2 bg-[#294D58] rounded-[10px] hover:bg-white/30 transition">
              <FaInstagram className="text-[#88CA4E]"  size={18} />
            </a>
            <a href="#" className="p-2 bg-[#294D58] rounded-[10px] transparent hover:bg-white/30 transition">
              <FaLinkedinIn className="text-[#88CA4E]" size={18} />
            </a>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t border-white/30 pt-6 text-sm text-[#f5f5f5]/80 text-center">
        &copy; {new Date().getFullYear()} Futuresphere Business & Innovation Hub. All rights reserved.
      </div>
    </footer>
  );
};
