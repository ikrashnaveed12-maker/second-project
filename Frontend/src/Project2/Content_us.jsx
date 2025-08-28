// import React from 'react'

// const Content_us = () => {
//   return (
//     <div className='bg-slate-900 flex pt-28 pb-8 flex-col items-center'>
//       <h1 className=' text-white text-4xl font-serif hover:text-blue-600'>Contact Us</h1>
//       <div className=''>
//         <label className='text-xl font-serif text-white ' htmlFor="">User Name :</label><br />
//         <input type="text" name="" id="" placeholder='User name...' className='rounded-md w-[33rem] p-2 mt-2'/><br /><br />
//         <label className='text-xl font-serif text-white' htmlFor="">E-mail :</label><br />
//         <input type="email" name="" id="" placeholder='E-mail...' className='rounded-md w-[33rem] p-2 mt-2'/><br /><br />
//         <label className='text-xl font-serif text-white ' htmlFor="">Message :</label><br />
//         <textarea name="msg" id="msg" cols="70" rows="7"className='rounded-md mt-2 p-2' placeholder='Message...'></textarea><br /><br />
//         <div className='flex gap-x-5 '>
//         <input type="reset" value="Reset" className='bg-blue-700 py-2 px-6 rounded-md text-black font-serif hover:text-white'/>
//         <input type="submit" value="Submit" className='bg-red-600 py-2 px-5 rounded-md font-serif hover:text-white'/>
//         </div>
//         </div>
//     </div>
//   )
// }

// export default Content_us

import React from 'react'

const Content_us = () => {
  return (
    <div className='bg-slate-900 flex pt-28 pb-12 flex-col items-center px-4'>
      <h1 className='text-white text-3xl md:text-4xl font-serif hover:text-blue-600 mb-8 border-b-2'>
        Contact Us
      </h1>

      
      <div className='w-full max-w-xl'>
        {/* Username */}
        <label className='text-lg md:text-xl font-serif text-white' htmlFor="username">
          User Name :
        </label>
        <input
          type="text"
          id="username"
          placeholder='User name...'
          className='rounded-md w-full p-2 mt-2 mb-6'
        />

        {/* Email */}
        <label className='text-lg md:text-xl font-serif text-white' htmlFor="email">
          E-mail :
        </label>
        <input
          type="email"
          id="email"
          placeholder='E-mail...'
          className='rounded-md w-full p-2 mt-2 mb-6'
        />

        {/* Message */}
        <label className='text-lg md:text-xl font-serif text-white' htmlFor="msg">
          Message :
        </label>
        <textarea
          name="msg"
          id="msg"
          rows="6"
          placeholder='Message...'
          className='rounded-md w-full mt-2 p-2 mb-6 resize-none'
        ></textarea>

        {/* Buttons */}
        <div className='flex flex-col sm:flex-row gap-4'>
          <input
            type="reset"
            value="Reset"
            className='bg-blue-700 py-2 px-6 rounded-md text-black font-serif hover:text-white transition-colors duration-300 w-full sm:w-auto'
          />
          <input
            type="submit"
            value="Submit"
            className='bg-red-600 py-2 px-6 rounded-md font-serif text-white hover:bg-red-700 transition-colors duration-300 w-full sm:w-auto'
          />
        </div>
      </div>
    </div>
  )
}

export default Content_us
