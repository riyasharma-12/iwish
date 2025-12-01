import React from 'react';
import img1 from "../../assets/section4.png";

const Section4 = () => {
  const data = [
    "Birthday Surprise Ideas",
    "Anniversary Wishlist",
    "Festival Gift Picks",
    "Special Day Memories"
  ];

  return (
    <div className="w-full py-10 bg-[#E5F1EF]">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-7">
          Customized wishlists for memorable celebrations
        </h1>

        <div className="flex gap-5">
          {data.map((text, index) => (
            <div key={index} className="relative w-70 h-80 rounded-lg overflow-hidden">

              {/* Image */}
              <img
                src={img1}
                alt=""
                className="w-full h-full object-cover"
              />

              {/* Full dark overlay */}
              <div className="absolute inset-0 bg-black/40"></div>

              {/* Bottom text inside overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white text-lg font-semibold">
                  {text}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Section4;
