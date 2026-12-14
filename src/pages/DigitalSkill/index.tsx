import React from "react"
import { Link } from "react-router-dom"
import { FaLaptopCode, FaLightbulb, FaChartLine } from "react-icons/fa"

export const DigitalSkill: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#00181D] to-[#016B83] px-6 py-12">
      
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl p-10 text-center animate-fadeIn">
        
        {/* Header */}
        <h1 className="text-6xl font-extrabold text-[#88CA4E]">Digital Skills</h1>
        <h2 className="text-2xl font-semibold text-[#294D58] mt-4">
          Unlock Your Potential — Coming Soon!
        </h2>
        
        {/* Description */}
        <p className="text-gray-600 mt-4 text-lg leading-relaxed">
          We’re preparing a world-class digital skills hub for you.  
          Learn, grow, and master the latest tools and technologies to thrive in today’s digital world.
        </p>

        {/* Features / Icons */}
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          <div className="flex flex-col items-center p-4">
            <FaLaptopCode className="text-4xl text-[#88CA4E]" />
            <span className="mt-2 text-[#294D58] font-semibold">Coding & Dev</span>
          </div>
          <div className="flex flex-col items-center p-4">
            <FaLightbulb className="text-4xl text-[#88CA4E]" />
            <span className="mt-2 text-[#294D58] font-semibold">Innovation</span>
          </div>
          <div className="flex flex-col items-center p-4">
            <FaChartLine className="text-4xl text-[#88CA4E]" />
            <span className="mt-2 text-[#294D58] font-semibold">Data Skills</span>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-10">
          <Link
            to="/"
            className="inline-block bg-[#88CA4E] text-[#294D58] px-8 py-3 rounded-xl font-bold hover:bg-[#7ab843] transition-all duration-300 hover:scale-105 shadow-md"
          >
            Back to Home
          </Link>
        </div>

        {/* Footer note */}
        <p className="text-sm text-gray-400 mt-6">Page under development | Stay tuned</p>
      </div>
    </div>
  )
}
