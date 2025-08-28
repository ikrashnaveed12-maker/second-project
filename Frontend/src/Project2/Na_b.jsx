// import React from 'react'
// import { Link } from 'react-router-dom'

// const Na_b = () => {
//   return (

//         <div className='h-20 bg-gradient-to-r from-yellow-500 to-indigo-700 flex justify-around items-center fixed z-50 w-full'>
//        <h1 className='font-serif text-4xl text-black pl-7'>IKRASH NAVEED</h1>
//        <div className='flex  text-lg font-serif text-white gap-x-16'>
//         <Link to={'/'} className='hover:text-yellow-500'>Home</Link>
//         <Link to={'/about'} className='hover:text-amber-950'>About Us</Link>     
//         <Link to={'/services'} className='hover:text-orange-500'>Services</Link>
//         <Link to={'/team'} className='hover:text-green-300'>Team</Link>
//         <Link to={'/contact'} className='hover:text-black'>Contact US</Link>
//         </div>
//        </div>
   
//   )
// }

// export default Na_b


import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Na_b = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <nav className="h-16 md:h-20 bg-gradient-to-r from-yellow-500 to-indigo-700 flex justify-between items-center fixed z-50 w-full px-4 md:px-8">
        {/* Logo */}
        <h1 className='font-serif text-2xl md:text-4xl text-black'>IKRASH NAVEED</h1>
        
        {/* Desktop Navigation */}
        <div className='hidden md:flex text-lg font-serif text-white gap-x-8 lg:gap-x-16'>
          <Link to={'/'} className='hover:text-yellow-500 transition-colors duration-300'>Home</Link>
          <Link to={'/about'} className='hover:text-amber-950 transition-colors duration-300'>About Us</Link>     
          <Link to={'/services'} className='hover:text-orange-500 transition-colors duration-300'>Services</Link>
          <Link to={'/team'} className='hover:text-green-300 transition-colors duration-300'>Team</Link>
          <Link to={'/contact'} className='hover:text-black transition-colors duration-300'>Contact US</Link>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>
      
      {/* Mobile Navigation Menu */}
      <div className={`fixed top-16 left-0 w-full bg-gradient-to-b from-yellow-500 to-indigo-700 z-40 transform transition-transformaq duration-300 ease-in-out md:hidden ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center py-4 space-y-4 font-serif text-white">
          <Link to={'/'} className="hover:text-yellow-500 transition-colors duration-300 py-2" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to={'/about'} className="hover:text-amber-950 transition-colors duration-300 py-2" onClick={() => setIsMenuOpen(false)}>About Us</Link>     
          <Link to={'/services'} className="hover:text-orange-500 transition-colors duration-300 py-2" onClick={() => setIsMenuOpen(false)}>Services</Link>
          <Link to={'/team'} className="hover:text-green-300 transition-colors duration-300 py-2" onClick={() => setIsMenuOpen(false)}>Team</Link>
          <Link to={'/contact'} className="hover:text-black transition-colors duration-300 py-2" onClick={() => setIsMenuOpen(false)}>Contact US</Link>
        </div>
      </div>
      
      {/* Spacer to prevent content from being hidden behind fixed navbar */}
      <div className="h-16 md:h-20"></div>
    </>
  )
}

export default Na_b