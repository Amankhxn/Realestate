import React from 'react'
import ProjectSlider from './ProjectSlider'

const Project = () => {
    return (
        <div className=' mx-auto  w-[90%] sm:w-[80%] md:w-[80%]  px-10 py-6' id='Projects'>
            <div className='flex flex-col gap-5  items-center '>

                <h1 className='font-bold text-3xl'>Projects <span className='underline text-center font-light underline-offset-4 decoration-1'>Completed</span></h1>
                <p className='text-gray-500 max-w-80 text-center '>Crafting Spaces, Building Legacies—Explore Our Portfolio</p>

                
            </div>

            <ProjectSlider />
        </div>
    )
}

export default Project
