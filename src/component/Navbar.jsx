
import { Globe, Search, User } from "lucide-react";
import logo from "../assets/logo.png";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="w-full bg-[#ffffff] shadow-sm">
      <nav className="max-w-[1200px] mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <img src={logo} alt="iWish" className="h-[42px] object-contain" />

        
        <div className="flex items-center gap-5">

          {/* Language Selector */}
          <div className="flex items-center gap-2 border border-gray-300 rounded-full px-2 py-1 bg-[#F3F3F3]  cursor-pointer">
            <Globe size={18} strokeWidth={1.5} className="text-yellow-700" />
            <span className="text-sm text-gray-900">En</span>
            <svg 
              width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1"
              className="text-gray-700 mt-2"
            >
              <path d="M2 4l4 4 4-4" />
            </svg>
          </div>

         
          <div className="hidden md:flex items-center bg-[#F3F3F3] px-4 py-2 rounded-full w-[400px] border border-[#E5E5E5]">
            <Search size={18} strokeWidth={1.5} className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search Products.."
              className="bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400 w-full"
            />
          </div>

          {/* Profile Icon */}
          <div className="  cursor-pointer">
             <Link to="/login">
            <FaUserCircle size={30} strokeWidth={1.5} className="text-gray-700"  /> 
             </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
