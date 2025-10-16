import React from 'react'
import Navbar from './Navbar'

const Header = () => {
    return (
        <div className='min-h-screen mb-4 bg-center bg-cover flex justify-center flex-col items-center overflow-hidden ' style={{ backgroundImage: "url('/header_img.png')" }} id='Header'>
            <Navbar />

            <div className=' mx-auto flex flex-col gap-6 w-[90%] sm:w-[80%] md:w-[80%]  px-10 py-6   '>

                <h1 className='text-center text-5xl font-semibold text-white  sm:text-6xl  md:text-6xl   lg:text-7xl '>Explore homes that fit your dreams</h1>
                <div className="btns flex gap-7 justify-center">
                    <a href='#Projects' className='text-white border border-white px-6 py-2 rounded cursor-pointer'>Projects</a>
                    <a href='#Contact' className='text-white bg-[#3B82F6] px-6 py-2 rounded cursor-pointer'>Contact us</a>
                </div>

            </div>
        </div>
    )
}

export default Header
