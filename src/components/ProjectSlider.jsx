import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'
import ProjectCard from './ProjectCard'

const ProjectSlider = () => {

    const [currIndex, setCurrIndex] = useState(0);
    const [cardsToShow, setCardsToShow] = useState(1);

    useEffect(() => {
        const updateCardsToShow = () => {
            if (window.innerWidth >= 1024) {
                setCardsToShow(projectsData.length);
            } else {
                setCardsToShow(1);
            }
        };
        updateCardsToShow();

        window.addEventListener('resize', updateCardsToShow);
        return () => window.removeEventListener('resize', updateCardsToShow);

    }, [])

    const nextProject = () => {
        setCurrIndex((prev) => (prev + 1) % projectsData.length)
    }

    const prevProject = () => {
        setCurrIndex((prev) => prev === 0 ? projectsData.length - 1 : prev - 1)
    }


    return (
        <div className='flex flex-col gap-4'>
            <div className='flex justify-end gap-4 ' >
                <button className='bg-gray-400 p-2 rounded cursor-pointer ' aria-label='Previous_project' onClick={prevProject} >
                    <img src={assets.left_arrow} alt="leftArrow" />
                </button>
                <button className='bg-gray-400 p-2 rounded cursor-pointer ' aria-label='Next_project' onClick={nextProject}>
                    <img src={assets.right_arrow} alt="rightArrow" />
                </button>
            </div>

            <div className='overflow-hidden'>

                <div className='flex gap-6 transition-transform duration-500 ease-in-out ' style={{ transform: ` translateX(-${(currIndex * 100) / cardsToShow}%)` }} >


                    {projectsData.map((project, index) => {
                        return (

                            <ProjectCard project={project}
                                key={index} />

                        )
                    })}


                </div>
            </div>

        </div>
    )
}

export default ProjectSlider
