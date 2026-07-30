// import React from "react";
// import { assets, cities } from "../assets/assets";
// const Hero = () => {
//   return (
//     <div className='flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-[url("/src/assets/heroImage.png")] bg-no-repeat bg-cover bg-center h-screen'>
//       <p className="bg-[#49B9FF]/50 px-3.5 py-1 rounded-full mt-20">
//         The Ultimate Hotel Experience
//       </p>
//       <h1 className="font-playfair text-2xl md:text-5xl md:text-[56px] md:leading-14 font-bold md:font-extrabold max-w-xl mt-4">
//         Discover Your Perfect Gateway Destination
//       </h1>
//       <p className="max-w-130 mt-2 text-sm md:text-base">
//         Experience luxury and comfort await at the India's most Exclusive hotels
//         and resorts. Start your journey with us today!
//       </p>

//       <form className="bg-white text-gray-500 rounded-lg px-6 py-4 mt-8 flex flex-col md:flex-row max-md:items-start gap-4 max-md:mx-auto">
//         <div>
//           <div className="flex items-center gap-2">
//             <img src={assets.calenderIcon} alt="" className="h-4" />
//             <label htmlFor="destinationInput">Destination</label>
//           </div>
//           <input
//             list="destinations"
//             id="destinationInput"
//             type="text"
//             className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
//             placeholder="Type here"
//             required
//           />
//           <datalist id="destinations">
//             {cities.map((city, index) => (
//               <option value={city} key={index} />
//             ))}
//           </datalist>
//         </div>

//         <div>
//           <div className="flex items-center gap-2">
//             <img src={assets.calenderIcon} alt="" className="h-4" />
//             <label htmlFor="checkIn">Check in</label>
//           </div>
//           <input
//             id="checkIn"
//             type="date"
//             className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
//           />
//         </div>

//         <div>
//           <div className="flex items-center gap-2">
//             <img src={assets.calenderIcon} alt="" className="h-4" />
//             <label htmlFor="checkOut">Check out</label>
//           </div>
//           <input
//             id="checkOut"
//             type="date"
//             className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none"
//           />
//         </div>

//         <div className="flex md:flex-col max-md:gap-2 max-md:items-center">
//           <label htmlFor="guests">Guests</label>
//           <input
//             min={1}
//             max={4}
//             id="guests"
//             type="number"
//             className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none  max-w-16"
//             placeholder="0"
//           />
//         </div>

//         <button className="flex items-center justify-center gap-1 rounded-md bg-black py-3 px-4 text-white my-auto cursor-pointer max-md:w-full max-md:py-1">
//           <img src={assets.searchIcon} alt="searchIcon" className="h-7" />
//           <span>Search</span>
//         </button>
//       </form>
//     </div>

//   );
// };

// export default Hero;

import React from "react";
import { assets, cities } from "../assets/assets";
import Weather from "./Weather";

const Hero = () => {
  return (
    <div className='relative min-h-screen bg-[url("/src/assets/heroImage.png")] bg-cover bg-center bg-no-repeat flex items-center'>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 w-full px-6 md:px-16 lg:px-24 xl:px-32 py-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <div className="text-white">
            <p className="inline-block bg-sky-500/30 border border-sky-300 px-4 py-2 rounded-full">
              ✈️ The Ultimate Travel Experience
            </p>

            <h1 className="font-playfair text-4xl md:text-6xl font-bold mt-6 leading-tight">
              Discover Your Perfect
              <br />
              Gateway Destination
            </h1>

            <p className="mt-5 text-gray-200 max-w-xl text-lg">
              Experience luxury and comfort at India's most exclusive hotels and
              resorts. Book hotels, explore destinations and enjoy your journey
              safely.
            </p>

            {/* SEARCH FORM */}

            <form className="bg-white rounded-2xl p-6 mt-10 shadow-2xl">
              <div className="grid md:grid-cols-5 gap-4">
                {/* Destination */}

                <div>
                  <div className="flex items-center gap-2">
                    <img src={assets.calenderIcon} className="w-4" alt="" />

                    <label className="text-gray-700 font-medium">
                      Destination
                    </label>
                  </div>

                  <input
                    list="destinations"
                    className="w-full border rounded-lg px-3 py-3 mt-2 outline-none text-gray-700"
                    placeholder="Enter City"
                  />

                  <datalist id="destinations">
                    {cities.map((city, index) => (
                      <option key={index} value={city} />
                    ))}
                  </datalist>
                </div>

                {/* Check In */}

                <div>
                  <div className="flex items-center gap-2">
                    <img src={assets.calenderIcon} className="w-4" alt="" />

                    <label className="text-gray-700 font-medium">
                      Check In
                    </label>
                  </div>

                  <input
                    type="date"
                    className="w-full border rounded-lg px-3 py-3 mt-2 outline-none text-gray-700"
                  />
                </div>

                {/* Check Out */}

                <div>
                  <div className="flex items-center gap-2">
                    <img src={assets.calenderIcon} className="w-4" alt="" />

                    <label className="text-gray-700 font-medium">
                      Check Out
                    </label>
                  </div>

                  <input
                    type="date"
                    className="w-full border rounded-lg px-3 py-3 mt-2 outline-none text-gray-700"
                  />
                </div>

                {/* Guests */}

                <div>
                  <label className="text-gray-700 font-medium">Guests</label>

                  <input
                    type="number"
                    min="1"
                    max="10"
                    placeholder="2"
                    className="w-full border rounded-lg px-3 py-3 mt-2 outline-none text-gray-700"
                  />
                </div>

                {/* Search */}

                <button
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-600 rounded-xl text-white mt-7 h-12 flex justify-center items-center gap-2 transition duration-300"
                >
                  <img src={assets.searchIcon} alt="" className="w-5" />
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT SIDE */}

          <div className="flex justify-center">
            <div className="w-full max-w-md">
              

                {/* Live Weather */}

                <div className="mt-8">
                  <Weather />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    
  );
};

export default Hero;
