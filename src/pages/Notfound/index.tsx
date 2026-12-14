import React from "react"
import { Link } from "react-router-dom"

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#00181D] to-[#016B83] px-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center animate-fadeIn">
        
        <h1 className="text-[96px] font-extrabold text-[#88CA4E] leading-none">
          404
        </h1>

        <h2 className="text-2xl font-bold text-[#294D58] mt-2">
          Page Not Found
        </h2>

        <p className="text-gray-600 mt-3">
         Oops! The page you’re looking for doesn’t exist.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-[#88CA4E] text-[#294D58] px-8 py-3 rounded-xl font-bold hover:bg-[#7ab843] transition-all duration-300 hover:scale-105 shadow-md"
          >
            Take Me Home
          </Link>
        </div>

        <p className="text-sm text-gray-400 mt-6">
          Error code: 404
        </p>
      </div>
    </div>
  )
}

export default NotFound
