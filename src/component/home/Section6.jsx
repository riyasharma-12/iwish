import React from 'react'
import dashboard from "../../assets/dashboard.png";

const Section6 = () => {
  return (
     <div className="w-full py-10 bg-[#E5F1EF99]">
      <div className="max-w-6xl mx-auto">
      <p className='text-black font-bold text-center max-w-xl mx-auto text-3xl'>Unite your family with a fun wishlist sharing group!</p>
      <div className='flex gap-10'>
        <div className='flex flex-col relative'>
          <div className='w-30 h-30 rounded-2xl bg-[#FDFFB6] ml-30 mb-10 text-center font-bold px-2 py-6 shadow-[inset_0_0_20px_rgba(0,0,0,0.3)]'>Avoid Duplicates</div>
          <div className='w-30 h-30 rounded-2xl  bg-[#DEDAF3] mt-10 text-center font-bold px-2 py-6 shadow-[inset_0_0_20px_rgba(0,0,0,0.3)]'>Keep the surprise</div>
        </div>
        <div className='mt-10'>
            <img src={dashboard} alt="" />
        </div>
         <div className='flex flex-col relative'>
          <div className='w-30 h-30 rounded-2xl bg-[#FFAEAD] mr-30 mb-10 text-center font-bold px-2 py-6 shadow-[inset_0_0_20px_rgba(0,0,0,0.3)]'>simplify your life</div>
          <div className='w-30 h-30 rounded-2xl  bg-[#FFD7A6] ml-30 mt-10 text-center font-bold px-2 py-6 shadow-[inset_0_0_20px_rgba(0,0,0,0.3)]'>Get gifts right</div>
        </div>
      </div>
      </div>
      </div>
  )
}

export default Section6
