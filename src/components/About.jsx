import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
    return (
        <div className='   mx-auto  w-[90%] sm:w-[80%] md:w-[80%]  px-10 py-6 flex flex-col gap-10 ' id='About'>
            <div className=' flex flex-col text-center gap-4  ' >

                <div className='flex text-3xl justify-center gap-3 '><span className='font-bold'>About </span><h2 className='underline text-center font-light underline-offset-4 decoration-1'> Our Brand </h2></div>
                <p className='text-gray-500 text-md max-w-80 mx-auto'>Passionate About Properties, Dedicated to Your Vision</p>

            </div>


            <div className='flex flex-col md:flex-row gap-6 items-center '>
                <div className="rightAbout w-[50%] max-sm:w-full sm:w-full ">
                    <img src={assets.brand_img} alt="img" className='w-full max-w-lg ' />
                </div>

                <div className="leftAbout w-[50%] max-sm:w-full sm:w-full flex flex-col gap-6 md:gap-4">
                    <div className='grid grid-cols-2 gap-4 w-96 md:gap-2 md:w-80  '>
                        <div className='h-20 w-40 md:h-16 md:w-36 '>
                            <h1 className='font-semibold text-4xl md:text-2xl lg:text-4xl '>+10</h1>
                            <p className='text-gray-500'>Years of Excellence</p>
                        </div>

                        <div className='h-20 w-40 ' >
                            <h1 className='font-semibold text-4xl md:text-2xl lg:text-4xl'>+12</h1>
                            <p className='text-gray-500'>Projects Completed</p>
                        </div>

                        <div className='h-20 w-40  '>
                            <h1 className='font-semibold text-4xl md:text-2xl lg:text-4xl'>+20</h1>
                            <p className='text-gray-500'>Mn. Sq. Ft. Delivered</p>
                        </div>

                        <div className='h-20 w-40 '>
                            <h1 className='font-semibold text-4xl md:text-2xl lg:text-4xl'>+25</h1>
                            <p className='text-gray-500'>On Going Projects</p>
                        </div>
                    </div>

                    <div>

                        <p className=' w-full text-gray-500 md:text-sm lg:text-md '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eveniet repellat neque obcaecati eos explicabo sit provident, eaque ipsa quod hic corrupti quia tempore blanditiis dolore reiciendis cumque porro deserunt ipsum . </p>
                    </div>

                    <div>

                        <a href='#Contact' className='text-white bg-[#3B82F6] px-6 py-2 rounded cursor-pointer'>Learn more</a>

                    </div>


                </div>

            </div>
        </div>
    )
}

export default About
