import React from 'react'
import img1 from "../../assets/section3.png"
import img2 from "../../assets/bg.png"
import lock from "../../assets/lock.png"
import shield from "../../assets/shield.png"
import gift from "../../assets/gift.png"
import time from '../../assets/time.png'
const Section3 = () => {
    return (
        <section
            className="relative w-full py-10 mt-4 overflow-hidden bg-center"
            style={{ backgroundImage: `url(${img2})` }}>
            <div className="absolute inset-0 bg-[#E2D0B7]  mix-blend-overlay "></div>
            <div className="relative z-10 max-w-6xl mx-auto px-4 flex justify-between">
                <div className='max-w-2xl py-2 '>
                    <p className='text-4xl font-bold mb-7'>So many fantastic <br /> features to love!</p>
                    <p className='max-w-xl'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quis aspernatur ducimus harum dolores consequuntur expedita numquam tempora nihil est in! Qui delectus id ullam voluptatum, officia ut maxime ab, quae deserunt blanditiis, perferendis nostrum rem placeat! Ipsum ut expedita labore saepe nihil recusandae, eius natus, reiciendis aut, </p>
                    <button className='mt-5 bg-[#D29B4C] text-white font-semibold text-sm px-3 py-2 rounded-lg'>create a wishlist</button>
                </div>
                <div className='space-x-4'>
                    <div className='absolute right-50 flex flex-col gap-3'>
                        <div className=' bg-[#FDFFB6] w-50 h-30 rounded-lg p-2' >
                            <img src={time} alt="" className='w-10 h-10'/>
                            <p class="font-semibold text-lg mt-2">Add any item in seconds!</p>
                        </div>
                        <div className=' bg-[#DEDAF3] w-50 h-30 rounded-lg p-2' >
                             <img src={lock} alt="" className='w-10 h-10'/>
                              <p class="font-semibold text-lg">Keep list password protected</p>
                           
                        </div>
                    </div>

                    <div className='absolute top-10 right-0 flex flex-col gap-3'>
                        <div className=' bg-[#D9EDF8] w-50 h-30 rounded-lg p-2' >
 <img src={shield} alt="" className='w-10 h-10'/>
                            <p class="font-semibold text-lg">Share lists or keep private</p>
                        </div>
                        <div className=' bg-[#FFAEAD] w-50 h-30 rounded-lg p-2' >
                             <img src={gift} alt="" className='w-10 h-10'/>
                            <p class="font-semibold text-lg ">Universal gift registry</p>
                        </div>
                    </div>


                </div>
            </div>
        </section>
    )
}

export default Section3
