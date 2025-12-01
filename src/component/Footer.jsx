import React from 'react'
import logo from "../assets/logo.png"
import icons from "../assets/icons.png"
import icons1 from "../assets/icons1.png"
import icons2 from "../assets/icons2.png"
const Footer = () => {
  return (
    <div className='bg-black w-full py-10'>
      <div className='max-w-5xl mx-auto mb-6'>
        {/* logo */}
        <div className='py-7 flex items-center justify-center'>
            <img src={logo} alt="" className='w-60'/>
        </div>
        {/* text */}
        <div className='flex justify-between mt-2'>
         <div className='flex gap-2'>
          <div>
              <img src={icons} alt="" className='w-15'/>
              </div>
          <div className='flex flex-col'>
            <p className='text-gray-500'>EMAIL US</p>
            <p className='text-gray-300 ' >info@sisf.com</p>
          </div>
         </div>

          <div className='flex gap-2'>
          <div>
              <img src={icons1} alt="" className='w-15'/>
              </div>
          <div className='flex flex-col'>
            <p className='text-gray-500'>PHONE NUMBER</p>
            <p className='text-gray-300 ' >info@sisf.com</p>
          </div>
         </div>


          <div className='flex gap-2'>
          <div>
              <img src={icons2} alt="" className='w-15'/>
              </div>
          <div className='flex flex-col'>
            <p className='text-gray-300'>A-199,sector63 Noida</p>
            <p className='text-gray-300 ' >U.P.(201301)</p>
          </div>
         </div>

        </div>
        </div> 
        {/* footer  */}
        <div className='bg-[#565656] w-full '>
         <div className='max-w-6xl mx-auto flex justify-between items-center'>
         <p className=' text-white py-4'>Copyright © 2023 iWish.sk | All rights reserved.</p>
         <p className=' text-white py-4'>Terms and conditions | Privacy Policy</p>
         </div>
        </div>
    </div>
  )
}

export default Footer
