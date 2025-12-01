import React from 'react'
import img1 from "../../assets/home1.png"
import img2 from '../../assets/sectionimg1.png'
import img3 from '../../assets/sectionimg2.png'
import img4 from '../../assets/sectionimg3.png'
import img5 from '../../assets/sectionimg4.png'
import img6 from '../../assets/sectionimg5.png'

const Section1 = () => {
  return (
   <section
      className="relative w-full py-28 overflow-hidden bg-cover bg-center min-h-[500px]"
      style={{ backgroundImage: `url(${img1})` }}
    >

      {/* LEFT TOP IMAGE */}
      <img
        src={img1}
        className="absolute  w-[10px] h-[180px] rounded-xl shadow-lg object-cover"
        alt=""
      />

      {/* LEFT BOTTOM IMAGE */}
      <img
        src={img2}
        className="absolute left-16 top-10 w-[180px] h-[220px] rounded-xl shadow-lg object-cover"
        alt=""
      />

      {/* RIGHT TOP IMAGE */}
      <img
        src={img5}
        className="absolute right-15 top-5 w-[190px] h-[250px] rounded-xl shadow-lg object-cover"
        alt=""
      />

      {/* RIGHT MIDDLE SMALL IMAGE */}
      <img
        src={img3}
        className="absolute left-50 bottom-0 w-[200px] h-[230px] rounded-xl shadow-lg object-cover "
        alt=""
      />

      {/* BOTTOM CENTER IMAGE */}
      <img
        src={img4}
        className="absolute right-30 bottom-5 -translate-x-1/2 w-[230px] h-[160px] rounded-xl shadow-lg object-cover"
        alt=""
      />

       <img
        src={img6}
        className="absolute right-20 bottom-25 -translate-x-1/2 w-[80px] h-[80px] rounded-xl shadow-lg object-cover mix-blend-multiply"
        alt=""
      />

     
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4 bottom-10">

        <h1 className="text-3xl md:text-4xl font-bold text-black ">
          Turn your wishes into <br /> unforgettable moments.
        </h1>

        <p className="text-lg text-gray-800 mt-4  max-w-2xl mx-auto ">
          “Create and share wishlists for any celebration — so
          your loved ones always get it right.”
        </p>

        <button className="mt-6 bg-[#C79A5B] text-white px-8 py-3  text-sm font-medium hover:bg-[#b4884f] transition rounded-lg">
          Create your first wishlist
        </button>

        <p className="mt-1 text-gray-700 text-sm">
          Turn your wish into reality
        </p>
      </div>
    </section>
  )
}

export default Section1
