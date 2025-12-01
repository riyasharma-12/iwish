import React from 'react'
import img2 from "../../assets/bg.png"
import img1 from "../../assets/image 40.png"
import img3 from "../../assets/image 41.png"
import img4 from "../../assets/image 42.png"
import img5 from "../../assets/image 43.png"
const Section7 = () => {
    return (
        <section
            className="relative w-full py-20  overflow-hidden bg-center"
            style={{ backgroundImage: `url(${img2})` }}>
            <div className="absolute inset-0 bg-[#E2D0B7]  mix-blend-overlay "></div>
            <div className='max-w-6xl mx-auto'>
                <p className='text-center font-bold text-3xl '>Our Affiliate Partners</p>
                <p className='text-center'>"In partnership with trusted affiliate networks."</p>
                {/* <div className='flex items-center justify-center gap-3 mt-5'>
                    <div className='bg-white rounded-xl w-30 h-10 flex items-center justify-center'>
                        <img src={img1} alt="" className='px-4 py-2' />
                    </div>
                    <div className='bg-white rounded-xl w-30 h-10 flex items-center justify-center'>
                        <img src={img5} alt="" className='px-4 py-2' />
                    </div>
                    <div className='bg-white rounded-xl w-30  flex flex-col items-center justify-center '>
                        <img src={img4} alt="" className='w-15 ' />
                  <p className='text-green-900 text-sm font-semibold'>C.J.Com</p>
                    </div>

                    <div className='bg-white rounded-xl w-30 h-10 flex items-center justify-center'>
                        <img src={img3} alt="" className='px-4 py-2 w-22' />
                    </div>
                </div> */}
                <div className='flex items-center justify-center gap-3 mt-5'>

                    {/* Box 1 */}
                    <div className='bg-white rounded-xl w-40 h-16 flex items-center justify-center'>
                        <img src={img1} alt="" className='px-4 py-2' />
                    </div>

                    {/* Box 2 */}
                    <div className='bg-white rounded-xl w-40 h-16 flex items-center justify-center'>
                        <img src={img5} alt="" className='px-4 py-2' />
                    </div>


                    <div className='bg-white rounded-xl w-40 h-16 flex flex-col items-center justify-center'>
                        <img src={img4} alt="" className='w-10 mb-1' />
                        <p className='text-green-900 text-xs font-semibold'>C.J.Com</p>
                    </div>

                    {/* Box 4 */}
                    <div className='bg-white rounded-xl w-40 h-16 flex items-center justify-center'>
                        <img src={img3} alt="" className='px-4 py-2 w-22' />
                    </div>

                </div>

            </div>
        </section>
    )
}

export default Section7
