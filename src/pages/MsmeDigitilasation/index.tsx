import React from "react"
import { Link } from "react-router-dom"
import { FaLaptop, FaChartBar, FaHandshake } from "react-icons/fa"

const MsmeDigitalisation: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#00181D] to-[#016B83] px-6 py-12">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl p-10 text-center animate-fadeIn">

        {/* Header */}
        <h1 className="text-6xl font-extrabold text-[#88CA4E]">MSME Digitalisation</h1>
        <h2 className="text-2xl font-semibold text-[#294D58] mt-4">
          Coming Soon! 💻
        </h2>

        {/* Description */}
        <p className="text-gray-600 mt-4 text-lg leading-relaxed">
          We are preparing a digital transformation hub for Micro, Small, and Medium Enterprises (MSMEs).  
          Learn how to digitalize your business, improve operations, and reach new markets.
        </p>

        {/* Features / Icons */}
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          <div className="flex flex-col items-center p-4">
            <FaLaptop className="text-4xl text-[#88CA4E]" />
            <span className="mt-2 text-[#294D58] font-semibold">Tech Solutions</span>
          </div>
          <div className="flex flex-col items-center p-4">
            <FaChartBar className="text-4xl text-[#88CA4E]" />
            <span className="mt-2 text-[#294D58] font-semibold">Data & Insights</span>
          </div>
          <div className="flex flex-col items-center p-4">
            <FaHandshake className="text-4xl text-[#88CA4E]" />
            <span className="mt-2 text-[#294D58] font-semibold">Business Growth</span>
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

        <p className="text-sm text-gray-400 mt-6">Page under development | Stay tuned</p>
      </div>
    </div>
  )
}

export default MsmeDigitalisation
