// import React from 'react'

// const Best_ser = () => {
//   return (
//     <div className='bg-slate-900 text-center'>
//       <h1 className='text-3xl text-center font-serif text-blue-700 pt-28 hover:text-yellow-500'>Best Services</h1>
//       {/* main div */}
//       <div className='flex gap-5 justify-evenly pb-20 pt-28'>
//         {/* div1 */}
//         <div className='w-[20vw] shadow-xl shadow-white hover:scale-125 transition duration-500'>
//           <h1 className='font-serif text-3xl bg-slate-300 pb-3 pt-3'>BASIC</h1>
//           {/* div2 */}
//          <div className='bg-white'>
//         <hr />
//         <h1 className='pb-3'>$ <span className='text-2xl'>20</span> / month</h1>
//         <h3 className='pb-2'>Responsiv Website</h3>
//         <h3 className='pb-1'>Free Name</h3>
//         <h3 className='pb-1'>Mobile Frendily</h3>
//         <h3 className='pb-1'>Webmail Free</h3>
//         <h3 className='pb-4'>Customer Sport</h3>
//         {/* div3 */}
//         <div className='bg-slate-300 pb-4'>
//         <hr className='pb-3'/>
//         <h3 className='bg-green-800 text-white pb-1 pt-1 w-20 text-center mx-auto'>Purchase</h3>  
//         </div>
//        </div>
//        </div>
//        {/* div2 */}
//         {/*div1 */}
//         <div className='w-[20vw] shadow-xl shadow-white hover:scale-125 transition duration-500'>
//           <h1 className='font-serif text-3xl bg-slate-300 pb-3 pt-3'>BASIC</h1>
//           {/* div2 */}
//          <div className='bg-white'>
//         <hr />
//         <h1 className='pb-3'>$ <span className='text-2xl'>50</span> / month</h1>
//         <h3 className='pb-2'>Responsiv Website</h3>
//         <h3 className='pb-1'>Free Name</h3>
//         <h3 className='pb-1'>Mobile Frendily</h3>
//         <h3 className='pb-1'>Webmail Free</h3>
//         <h3 className='pb-4'>Customer Sport</h3>
//         {/* div3 */}
//         <div className='bg-slate-300 pb-4'>
//         <hr className='pb-3'/>
//         <h3 className='bg-green-800 text-white pb-1 pt-1 w-20 text-center mx-auto'>Purchase</h3>  
//         </div>
//        </div>
//        </div>
//        {/* div3 */}
//         {/*div1 */}
//         <div className='w-[20vw] shadow-xl shadow-white hover:scale-125 transition duration-500 gap-y-48'>
//           <h1 className='font-serif text-3xl bg-slate-300 pb-3 pt-3'>BASIC</h1>
//           {/* div2 */}
//          <div className='bg-white'>
//         <hr />
//         <h1 className='pb-3'>$ <span className='text-2xl'>70</span> / month</h1>
//         <h3 className='pb-2'>Responsiv Website</h3>
//         <h3 className='pb-1'>Free Name</h3>
//         <h3 className='pb-1'>Mobile Frendily</h3>
//         <h3 className='pb-1'>Webmail Free</h3>
//         <h3 className='pb-4'>Customer Sport</h3>
//         {/* div3 */}
//         <div className='bg-slate-300 pb-4'>
//         <hr className='pb-3'/>
//         <h3 className='bg-green-800 text-white pb-1 pt-1 w-20 text-center mx-auto'>Purchase</h3>  
//         </div>
//        </div>
//        </div>
//        </div>
//     </div>
//   )
// }

// export default Best_ser;




import React from 'react'

const Best_ser = () => {
  return (
    <div className='bg-slate-900 text-center py-16 px-4 sm:px-6'>
      <div className='flex justify-center'>
      <h1 className='text-3xl md:text-4xl font-serif text-blue-700 pt-8 md:pt-16 hover:text-yellow-500 transition-colors duration-300 mb-12 border-b-2 pb-1'>
        Best Services
      </h1>
      </div>
      
      {/* Grid container */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center pb-16 pt-8 max-w-6xl mx-auto'>
        
        {/* Card 1 - BASIC */}
        <div className='w-full max-w-xs sm:max-w-sm md:max-w-none shadow-md shadow-white hover:scale-105 transition-transform duration-500 rounded-lg overflow-hidden'>
          <h1 className='font-serif text-2xl sm:text-3xl bg-slate-300 py-4'>BASIC</h1>
          <div className='bg-white'>
            <div className='py-5 px-4'>
              <h1 className='pb-3'>$ <span className='text-2xl sm:text-3xl'>20</span> / month</h1>
              <h3 className='pb-2'>Responsive Website</h3>
              <h3 className='pb-2'>Free Domain</h3>
              <h3 className='pb-2'>Mobile Friendly</h3>
              <h3 className='pb-2'>Webmail Free</h3>
              <h3 className='pb-4'>Customer Support</h3>
            </div>
            <div className='bg-slate-300 py-4 px-4'>
              <button className='bg-green-800 text-white py-2 px-6 rounded-md hover:bg-green-700 transition-colors duration-300 w-full sm:w-auto'>
                Purchase
              </button>  
            </div>
          </div>
        </div>
        
        {/* Card 2 - STANDARD */}
        <div className='w-full max-w-xs sm:max-w-sm md:max-w-none shadow-md shadow-white hover:scale-105 transition-transform duration-500 rounded-lg overflow-hidden'>
          <h1 className='font-serif text-2xl sm:text-3xl bg-yellow-500 py-4'>STANDARD</h1>
          <div className='bg-white'>
            <div className='py-5 px-4'>
              <h1 className='pb-3'>$ <span className='text-2xl sm:text-3xl bg-yellow-500'>40</span> / month</h1>
              <h3 className='pb-2'>Responsive Website</h3>
              <h3 className='pb-2'>Free Domain</h3>
              <h3 className='pb-2'>Mobile Friendly</h3>
              <h3 className='pb-2'>Webmail Free</h3>
              <h3 className='pb-4'>Customer Support</h3>
            </div>
            <div className='bg-slate-300 py-4 px-4'>
              <button className='bg-green-800 text-white py-2 px-6 rounded-md hover:bg-green-700 transition-colors duration-300 w-full sm:w-auto'>
                Purchase
              </button>  
            </div>
          </div>
        </div>
        
        {/* Card 3 - PREMIUM */}
        <div className='w-full max-w-xs sm:max-w-sm md:max-w-sm shadow-md shadow-white hover:scale-105 transition-transform duration-500 rounded-lg overflow-hidden md:col-span-2 lg:col-span-1'>
          <h1 className='font-serif text-2xl sm:text-3xl bg-slate-300 py-4'>UNLIMITED</h1>
          <div className='bg-white'>
            <div className='py-5 px-4'>
              <h1 className='pb-3'>$ <span className='text-2xl sm:text-3xl'>60</span> / month</h1>
              <h3 className='pb-2'>Responsive Website</h3>
              <h3 className='pb-2'>Free Domain</h3>
              <h3 className='pb-2'>Mobile Friendly</h3>
              <h3 className='pb-2'>Webmail Free</h3>
              <h3 className='pb-4'>Customer Support</h3>
            </div>
            <div className='bg-slate-300 py-4 px-4'>
              <button className='bg-green-800 text-white py-2 px-6 rounded-md hover:bg-green-700 transition-colors duration-300 w-full sm:w-auto'>
                Purchase
              </button>  
            </div>
          </div>
        </div>
        
      </div>
    </div>
  )
}

export default Best_ser


