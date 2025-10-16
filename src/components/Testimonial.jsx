import React from 'react'
import TestimonialCard from './TestimonialCard'

const Testimonial = () => {
    return (
        <div>
            <div className=' mx-auto  w-[90%] sm:w-[80%] md:w-[80%]  px-10 py-6 flex flex-col gap-4 'id='Testimonials' >
                <div className='flex flex-col gap-5  items-center '>

                    <h1 className='font-bold text-3xl'>Customer  <span className='underline text-center font-light underline-offset-4 decoration-1'>Testimonials</span></h1>
                    <p className='text-gray-500 max-w-80 text-center '>Real Stories from Those Who Found Home with Us</p>

                </div>

                <TestimonialCard />

            </div>
        </div>
    )
}

export default Testimonial
