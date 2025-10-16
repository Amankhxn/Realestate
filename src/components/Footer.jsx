import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div className='bg-[#111827] '>

            <div className=' text-white flex flex-wrap mx-auto  gap-5 w-[90%] sm:w-[80%] md:w-[80%] md:jus  px-10 py-6 justify-between border-b-[1px] border-gray-500 '>
                <div className="left flex flex-col gap-3">
                    <img src={assets.logo_dark} alt="logo" className='w-[33%]' />
                    <p className='w-90 text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem soluta molestias temporibus sed repudiandae inventore.</p>
                </div>
                <div className="middle flex flex-col gap-3">
                    <h1 className='text-lg font-semibold'>Company</h1>
                    <ul className='text-gray-500 gap-2'>
                        <li><a href="">Home</a></li>
                        <li><a href="">About us</a></li>
                        <li><a href="">Contact us</a></li>
                        <li><a href="">Privacy Policy</a></li>
                    </ul>
                </div>
                <div className="right flex flex-col gap-3">
                    <h1 className='text-lg font-semibold'>
                        Subscribe to our news Letter
                    </h1>

                    <p className='text-gray-500'>
                        The latest news, articles, and resources, sent to your inbox weekly.
                    </p>

                    <div className="form flex gap-2">
                        <input type="text" placeholder='Enter your Email' className='text-black px-3 py-2 bg-gray-50  rounded ' />
                        <a href='#Contact' className='text-white bg-[#3B82F6] px-6 py-2 rounded cursor-pointer'>Subscribe</a>

                    </div>
                </div>
            </div>
            <div className='flex justify-center items-center py-4 px-2  '>
                <p className='text-gray-500'>Copyright 2024 © GreatStack. All Right Reserved</p>
            </div>
        </div>
    )
}

export default Footer
