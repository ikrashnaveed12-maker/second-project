// import React from 'react'
// import { RiComputerLine } from "react-icons/ri";
// import { IoIosTrophy } from "react-icons/io";
// import { FaPen } from "react-icons/fa";
// const About_us = () => {
//   return (
//     <div className='bg-slate-900'>
//         <h1 className='text-blue-700 text-4xl text-center font-serif pt-28 hover:text-yellow-400'>About Us</h1>
//         <div className='flex items-center justify-evenly pt-32 pb-44'>
//         {/* div1    */}
//         <div className='w-[30vw] flex flex-col items-center'>
//         <RiComputerLine className='text-white text-6xl animate-bounce hover:text-black'/>
//         <h1 className='text-3xl text-white hover:text-red-500'>Easy to Use</h1>
//         <p className='text-white text-justify w-72 hover:text-blue-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad quam dolorem, blanditiis rerum sequi sed voluptate aperiam minus.</p>
//         </div>
//         {/* div2 */}
//         <div className='w-[30vw] flex flex-col items-center'>
//         <IoIosTrophy className='text-white text-6xl animate-bounce hover:text-black '/>
//         <h1 className='text-white text-3xl hover:text-red-500'>Aweson Design</h1>
//          <p className='text-white text-justify w-72 hover:text-blue-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad quam dolorem, blanditiis rerum sequi sed voluptate aperiam minus.</p>
//         </div>
//         {/* div3 */}
//         <div className='w-[30vw] flex flex-col items-center'>
//         <FaPen className='text-white text-5xl animate-bounce hover:text-black'/>
//         <h1 className='text-white text-3xl hover:text-red-500'>Easy to Costomize</h1>
//          <p className='text-white text-justify w-72 hover:text-blue-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad quam dolorem, blanditiis rerum sequi sed voluptate aperiam minus.</p>
//         </div>
//         </div>
//     </div>
//   )
// }

// export default About_us

import React from 'react'
import { RiComputerLine } from "react-icons/ri";
import { IoIosTrophy } from "react-icons/io";
import { FaPen } from "react-icons/fa";
const About_us = () => {
  return (
    <div className='bg-slate-900'>
        <h1 className='text-blue-700 text-4xl text-center font-serif pt-28 hover:text-yellow-400 border-b-2'>About Us</h1>
        <div className='flex items-center justify-evenly pt-32 pb-44'>
        {/* div1    */}
        <div className='w-[30vw] flex flex-col items-center'>
        <RiComputerLine className='text-white text-6xl animate-bounce hover:text-yellow-500'/>
        <h1 className='text-3xl text-white hover:text-red-500'>Easy to Use</h1>
        <p className='text-white text-justify w-72 hover:text-blue-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad quam dolorem, blanditiis rerum sequi sed voluptate aperiam minus.</p>
        </div>
        {/* div2 */}
        <div className='w-[30vw] flex flex-col items-center'>
        <IoIosTrophy className='text-white text-6xl animate-bounce hover:text-yellow-500 '/>
        <h1 className='text-white text-3xl hover:text-red-500'>Aweson Design</h1>
         <p className='text-white text-justify w-72 hover:text-blue-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad quam dolorem, blanditiis rerum sequi sed voluptate aperiam minus.</p>
        </div>
        {/* div3 */}
        <div className='w-[30vw] flex flex-col items-center'>
        <FaPen className='text-white text-5xl animate-bounce hover:text-yellow-500'/>
        <h1 className='text-white text-3xl hover:text-red-500'>Easy to Costomize</h1>
         <p className='text-white text-justify w-72 hover:text-blue-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ad quam dolorem, blanditiis rerum sequi sed voluptate aperiam minus.</p>
        </div>
        </div>
    </div>
  )
}

export default About_us 