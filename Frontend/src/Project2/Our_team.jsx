// // 

// import React from 'react';
// import { FaCamera, FaNoteSticky, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
// import { FiMessageCircle } from "react-icons/fi";

// const Our_team = () => {
//   // In a real application, you would import these images
//   // For this example, I'll use placeholder images
//   return (
//     <div className='bg-slate-900 py-12 md:py-20'>
//       <h1 className='text-3xl md:text-4xl text-blue-500 text-center pt-8 md:pt-10 pb-6 font-serif hover:text-yellow-500 transition-colors duration-300'>Our Team</h1>
      
//       <div className='container mx-auto px-4'>
//         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 pt-7 pb-6'>
//           {/* Team Member 1 */}
//           <div className='bg-slate-800 rounded-xl p-6 flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300'>
//             <div className='relative mb-4'>
//               <div className='w-40 h-40 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-6xl'>
//                 EM
//               </div>
//               <div className='absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-sm'>
//                 CEO
//               </div>
//             </div>
//             <h1 className='text-2xl md:text-3xl text-white pt-5 pb-4 hover:text-orange-600 transition-colors duration-300'>Elon Musk</h1>
//             <h1 className='text-blue-400 text-xl md:text-2xl font-semibold pb-2 hover:text-green-600 transition-colors duration-300'>CEO & Founder</h1>
//             <p className='text-yellow-500 font-semibold text-lg md:text-xl text-center'>Web Developer and Programmer</p>
//             <div className='flex gap-5 pt-6'>
//               <a href="#" className='text-white text-2xl hover:text-blue-400 transition-colors duration-300'><FaTwitter /></a>
//               <a href="#" className='text-white text-2xl hover:text-blue-400 transition-colors duration-300'><FaLinkedin /></a>
//               <a href="#" className='text-white text-2xl hover:text-blue-400 transition-colors duration-300'><FaInstagram /></a>
//             </div>
//           </div>

//           {/* Team Member 2 */}
//           <div className='bg-slate-800 rounded-xl p-6 flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300'>
//             <div className='relative mb-4'>
//               <div className='w-40 h-40 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white text-6xl'>
//                 RA
//               </div>
//               <div className='absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-sm'>
//                 VCEO
//               </div>
//             </div>
//             <h1 className='text-2xl md:text-3xl text-white pt-5 pb-4 hover:text-orange-600 transition-colors duration-300'>RAMAZY ALYA</h1>
//             <h1 className='text-blue-400 text-xl md:text-2xl font-semibold pb-2 hover:text-green-600 transition-colors duration-300'>VCEO and Planner</h1>
//             <p className='text-yellow-500 font-semibold text-lg md:text-xl text-center'>IT Export</p>
//             <div className='flex gap-5 pt-6'>
//               <a href="#" className='text-white text-2xl hover:text-green-400 transition-colors duration-300'><FaTwitter /></a>
//               <a href="#" className='text-white text-2xl hover:text-green-400 transition-colors duration-300'><FaLinkedin /></a>
//               <a href="#" className='text-white text-2xl hover:text-green-400 transition-colors duration-300'><FaInstagram /></a>
//             </div>
//           </div>

//           {/* Team Member 3 */}
//           <div className='bg-slate-800 rounded-xl p-6 flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300'>
//             <div className='relative mb-4'>
//               <div className='w-40 h-40 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-6xl'>
//               </div>
//               <div className='absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-purple-500 text-white px-3 py-1 rounded-full text-sm'>
//                 Director
//               </div>
//             </div>
//             <h1 className='text-2xl md:text-3xl text-white pt-5 pb-4 hover:text-orange-600 transition-colors duration-300'>JANIFER OKLA</h1>
//             <h1 className='text-blue-400 text-xl md:text-2xl font-semibold pb-2 hover:text-green-600 transition-colors duration-300'>Managing Director</h1>
//             <p className='text-yellow-500 font-semibold text-lg md:text-xl text-center'>Web Designer</p>
//             <div className='flex gap-5 pt-6'>
//               <a href="#" className='text-white text-2xl hover:text-purple-400 transition-colors duration-300'><FaTwitter /></a>
//               <a href="#" className='text-white text-2xl hover:text-purple-400 transition-colors duration-300'><FaLinkedin /></a>
//               <a href="#" className='text-white text-2xl hover:text-purple-400 transition-colors duration-300'><FaInstagram /></a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Our_team;
  

import React from 'react';
import { FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

const Our_team = () => {
  return (
    <div className='bg-slate-900 py-12 md:py-20 '>
      <div className='flex justify-center'>
        <h1 className='text-3xl md:text-4xl text-blue-500 text-center pt-8 md:pt-10 font-serif hover:text-yellow-500 transition-colors duration-300 border-b-2 pb-1 w-48'>
        Our Team
      </h1>
      </div>
      
      <div className='container mx-auto px-4'>
        {/* Responsive Grid (1 → 2 → 3 cols) */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 pt-7 pb-6'>

          {/* Team Member 1 */}
          <div className='bg-slate-800 rounded-xl p-6 flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300'>
            <div className='relative mb-4'>
              <div className='w-40 h-40 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-6xl'>
                EM
              </div>
              <div className='absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-3 py-1 rounded-full text-sm'>
                CEO
              </div>
            </div>
            <h1 className='text-2xl md:text-3xl text-white pt-5 pb-4 hover:text-orange-600 transition-colors duration-300' id='name'>Elon Musk</h1>
            <h2 className='text-blue-400 text-xl md:text-2xl font-semibold pb-2 hover:text-yellow-500 transition-colors duration-300' id='managing'>CEO & Founder</h2>
            <p className='text-yellow-500 font-semibold text-lg md:text-xl text-center' id='designation'>Web Developer and Programmer</p>
            <div className='flex gap-5 pt-6'>
              <a href="#" className='text-white text-2xl hover:text-blue-400 transition-colors duration-300'><FaTwitter /></a>
              <a href="#" className='text-white text-2xl hover:text-blue-400 transition-colors duration-300'><FaLinkedin /></a>
              <a href="#" className='text-white text-2xl hover:text-blue-400 transition-colors duration-300'><FaInstagram /></a>
            </div>
          </div>

          {/* Team Member 2 */}
          <div className='bg-slate-800 rounded-xl p-6 flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300'>
            <div className='relative mb-4'>
              <div className='w-40 h-40 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white text-6xl'>
                RA
              </div>
              <div className='absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-sm'>
                VCEO
              </div>
            </div>
            <h1 className='text-2xl md:text-3xl text-white pt-5 pb-4 hover:text-orange-600 transition-colors duration-300' id='name'>RAMAZY ALYA</h1>
            <h2 className='text-blue-400 text-xl md:text-2xl font-semibold pb-2 hover:text-yellow-500 transition-colors duration-300' id='managing'>VCEO and Planner</h2>
            <p className='text-yellow-500 font-semibold text-lg md:text-xl text-center' id='designation'>IT Expert</p>
            <div className='flex gap-5 pt-6'>
              <a href="#" className='text-white text-2xl hover:text-green-400 transition-colors duration-300'><FaTwitter /></a>
              <a href="#" className='text-white text-2xl hover:text-green-400 transition-colors duration-300'><FaLinkedin /></a>
              <a href="#" className='text-white text-2xl hover:text-green-400 transition-colors duration-300'><FaInstagram /></a>
            </div>
          </div>

          {/* Team Member 3 */}
          <div className='bg-slate-800 rounded-xl p-6 flex flex-col items-center transform hover:-translate-y-2 transition-transform duration-300'>
            <div className='relative mb-4'>
              <div className='w-40 h-40 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-6xl'>
                JO
              </div>
              <div className='absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-purple-500 text-white px-3 py-1 rounded-full text-sm'>
                Director
              </div>
            </div>
            <h1 className='text-2xl md:text-3xl text-white pt-5 pb-4 hover:text-orange-600 transition-colors duration-300' id='name'>JANIFER OKLA</h1>
            <h2 className='text-blue-400 text-xl md:text-2xl font-semibold pb-2 hover:text-yellow-500 transition-colors duration-300' id='managing'>Managing Director</h2>
            <p className='text-yellow-500 font-semibold text-lg md:text-xl text-center' id='designation'>Web Designer</p>
            <div className='flex gap-5 pt-6'>
              <a href="#" className='text-white text-2xl hover:text-purple-400 transition-colors duration-300'><FaTwitter /></a>
              <a href="#" className='text-white text-2xl hover:text-purple-400 transition-colors duration-300'><FaLinkedin /></a>
              <a href="#" className='text-white text-2xl hover:text-purple-400 transition-colors duration-300'><FaInstagram /></a>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Our_team;
