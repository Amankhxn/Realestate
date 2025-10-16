import React from 'react'
import { assets, testimonialsData } from '../assets/assets'

const TestimonialCard = () => {
    return (
        <div className='flex flex-wrap gap-6'>
            {testimonialsData.map((testi, index) => {
                return (
                    <>
                        <div className='card flex flex-col gap-5 justify-center text-center px-4 py-6 w-84 shadow-2xl border-[1px] border-gray-200 rounded items-center mx-auto' key={index}>
                            <img src={testi.image} alt="profile" className='w-24 mx-auto' />
                            <div>

                                <h2 className='font-semibold text-2xl'>{testi.name}</h2>
                                <p className='text-gray-500'>{testi.title}</p>


                            </div>

                            <div className='flex gap-1 justify-center'>
                                <img src={assets.star_icon} alt="star" />
                                <img src={assets.star_icon} alt="star" />
                                <img src={assets.star_icon} alt="star" />
                                <img src={assets.star_icon} alt="star" />
                                <img src={assets.star_icon} alt="star" />
                            </div>

                            <p className='text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum corrupti unde quaerat ab quas similique, doloremque aut accusantium sit nulla. Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
                        </div>
                    </>
                )


            })}
        </div>
    )
}

export default TestimonialCard
