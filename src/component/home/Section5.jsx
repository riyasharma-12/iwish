import React from 'react'
import bg1 from "../../assets/bg1.png";
import img1 from "../../assets/section5.1.png";
import img2 from "../../assets/section5.2.png";
const Section5 = () => {
  return (
      <section
                className="relative w-full py-20 overflow-hidden bg-center "
                style={{ backgroundImage: `url(${bg1})` }}>
                <div className="absolute inset-0 bg-[#FFFDEB]  mix-blend-overlay"></div>
                <div className="relative z-10 max-w-6xl mx-auto px-4 flex justify-between">
                    <div className='max-w-2xl mt-35'>
                        <button className='bg-[#5BC0EB] text-white font-bold text-xl px-10 py-2 w-100'>Specially made for kids</button>
                        <p className='text-black font-semibold text-lg max-w-xl py-2'>"Parents can manage kids'wishlists easily --- all under one secure Family account"</p>
                        <button className='mt-3 bg-[#D29B4C] text-white font-semibold text-sm px-3 py-2 rounded-lg'>create a wishlist</button>
                    </div>
                    <div className='max-w-2xl '>
                        <div className='absolute right-50'>
                        <img src={img2} alt=""  className='w-70 h-50 mr-5'/>
                        </div>
                        <div className='mt-15'>
                            <img src={img1} alt="" className='w-80 h-70 '/>
                        </div>
                    </div>
                </div>
                </section>
  )
}

export default Section5
