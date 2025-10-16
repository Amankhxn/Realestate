import React, { useState } from 'react'
import { projectsData } from '../assets/assets';

const ProjectCard = ({project , index}) => {


    return (
        <div key={index} className=' flex-shrink-0 w-60 overflow-visible'  >
            <div className=' relative overflow-visible'>

                <img src={project.image} alt={project.title} className='w-full mb-14' />

                <div className='absolute left-0 right-0 bottom-0 translate-y-1/2 flex flex-col w-[85%] rounded shadow mx-auto  px-2 py-1 justify-center bg-white'>
                    <h1>{project.title}</h1>
                    <p>{project.price} | {project.location}</p>
                </div>
            </div>
        </div>
    )
}

export default ProjectCard
