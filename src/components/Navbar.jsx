import React, { useState } from 'react'
import { assets } from '../assets/assets'



const Navbar = () => {

  const [mobileMenu, setMobileMenu] = useState(false);

  return (


    <>
      <nav className='absolute top-0 left-0 w-full z-10 '>


        <div className=' mx-auto flex justify-between items-center py-4  px-24 max-sm:px-14  sm:px-20   md:px-24 lg:px-32  bg-transparent  transition-all duration-500 ease-in-out '>

          <img src={assets.logo} alt="logo" className=' max-sm:w-30 ' />

          <ul className='hidden md:flex gap-7 text-white'>
            <li><a className='hover:text-gray-500' href="#Header">Home</a></li>
            <li><a className='hover:text-gray-500' href="#About">About</a></li>
            <li><a className='hover:text-gray-500' href="#Projects">Projets</a></li>
            <li><a className='hover:text-gray-500' href="#Testimonials">Testimonials</a></li>
          </ul>

          <button className='hidden md:block bg-white py-2 px-8 rounded-full cursor-pointer'>Sign up</button>
          <img src={assets.menu_icon} alt="menu_icon" className='md:hidden w-7 cursor-pointer' onClick={() => setMobileMenu(prev => !prev)} />
        </div>

        {/* mobile-menu  */}

        {/* <div className={`md:hidden  ${mobileMenu ? 'fixed w-full  ' : 'h-0 w-0'}  top-0 right-0 bottom-0 left-0 bg-white overflow-hidden  transition-all duration-500 ease-in-out`}> */}
        <div className={`md:hidden fixed top-0 right-0 h-full w-[60%] bg-white z-50 transform transition-transform duration-500 ease-in-out ${mobileMenu ? "translate-x-0" : "translate-x-full"}`}>
          <div className='flex justify-end p-6 cursor-pointer'><img src={assets.cross_icon} alt="cross" className='w-6  transition-all duration-500 ease-in-out' onClick={() => setMobileMenu(prev => !prev)} /></div>
          <ul className='flex justify-center items-center flex-col h-[80vh]  gap-5 text-2xl '>
            <li><a onClick={() => setMobileMenu(prev => false)} href="#Header"> Home</a></li>
            <li><a onClick={() => setMobileMenu(prev => false)} href="#About"> About</a></li>
            <li><a onClick={() => setMobileMenu(prev => false)} href="#Projects">Project</a></li>
            <li><a onClick={() => setMobileMenu(prev => false)} href="#Testimonial">Testimonial</a></li>
          </ul>
        </div>

      </nav >


    </>
  )
}

export default Navbar
