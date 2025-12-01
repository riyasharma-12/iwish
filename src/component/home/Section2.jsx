import React from 'react'

const Section2 = () => {
    return (
        <div className="w-full py-10 bg-white">
            <h2 className="text-center text-4xl font-bold mb-10">
                How it works for you
            </h2>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4">

                {/* Step 1 */}
                <div className="relative bg-[#FAF3E0] p-6 rounded-xl shadow-sm overflow-hidden">
                    {/* Half circles */}
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply opacity-40 translate-x-1/2 translate-y-1/2"></div>


                    <span className="bg-[#D29B4C] text-white text-sm px-4 py-1 rounded-full">
                        Step 1
                    </span>
                    <p className="mt-4 font-bold">Login to your account</p>
                </div>

                {/* Step 2 */}
                <div className="relative bg-[#FAF3E0] p-6 rounded-xl shadow-sm overflow-hidden">
                    {/* Half circles */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply opacity-40 translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply opacity-40 -translate-x-1/2 translate-y-1/2"></div>

                    <span className="bg-[#D29B4C] text-white text-sm px-4 py-1 rounded-full">
                        Step 2
                    </span>
                    <p className="mt-4 font-bold">
                        Create multiple wishlists for every occasion
                    </p>
                </div>

                {/* Step 3 */}
                <div className="relative bg-[#FAF3E0] p-6 rounded-xl shadow-sm overflow-hidden">

                    {/* Top-left half circle */}
                    <div className="absolute top-0 left-0 w-32 h-32 bg-green-200 rounded-full 
      mix-blend-multiply opacity-40 -translate-x-1/2 -translate-y-1/2"></div>

                    {/* Bottom-right half circle */}
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-green-200 rounded-full 
      mix-blend-multiply opacity-40 translate-x-1/2 translate-y-1/2"></div>

                    <span className="bg-[#D29B4C] text-white text-sm px-4 py-1 rounded-full">
                        Step 3
                    </span>

                    <p className="mt-4 font-bold">
                        Keep your lists private with a password
                    </p>
                </div>


                {/* Step 4 */}
                <div className="relative bg-[#FAF3E0] p-6 rounded-xl shadow-sm overflow-hidden">
                    {/* Half circles */}
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply opacity-40 -translate-x-1/2 translate-y-1/2"></div>

                    <span className="bg-[#D29B4C] text-white text-sm px-4 py-1 rounded-full">
                        Step 4
                    </span>
                    <p className="mt-4 font-bold">
                        Easily share your list with friends and family
                    </p>
                </div>

            </div>
        </div>

    )
}

export default Section2
