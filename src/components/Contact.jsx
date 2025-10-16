import React from 'react'

const Contact = () => {
    return (
        <div>
            <div className=' mx-auto  w-[90%] sm:w-[90%] md:w-[80%]  px-10 py-6 flex flex-col gap-4 ' id='Contact'>
                <div className='flex flex-col gap-5  items-center '>

                    <h1 className='font-bold text-3xl'>Contact  <span className='underline text-center font-light underline-offset-4 decoration-1'>With Us</span></h1>
                    <p className='text-gray-500 max-w-80 text-center '>Ready to Make a Move? Let’s Build Your Future Together</p>

                </div>


                {/* <form className=' flex flex-col justify-center items-center gap-8 py-8'>
                    <div className='flex flex-wrap justify-center items-center gap-12  '>
                        <div className="name flex flex-col gap-3   w-[270px] ">
                            <label htmlFor="identity" className=' text-lg'>Name</label>
                            <input type="text" name='Identity' placeholder='Enter Your Name ' className=' px-3 py-2 border-[1px] border-gray-400 ' required />
                        </div>
                        <div className="email flex flex-col gap-3  w-[270px] ">
                            <label htmlFor="identity" className='text-lg'>Email</label>
                            <input type="text" name='Identity' placeholder='Enter Your Name ' className=' px-3 py-2 border-[1px] border-gray-400' required />
                        </div>
                    </div>
                    <div className="textbox flex flex-col  justify-center w-[52%] gap-3">
                        <label htmlFor="textform" className=' text-lg'> Message </label>
                        <textarea name="textform" placeholder='Send Message' className='w-full
                         h-50 p-3 border-[1px] border-gray-400 '></textarea>
                    </div>
                    <button > <a href='#Contact' className='text-white bg-[#3B82F6] px-6 py-2 rounded cursor-pointer'>Send Message</a></button>
                </form> */}

                {/* <form className='border-2 w-full mx-auto p-5 flex flex-col items-center  ' >
                    <div className='border-2 border-red-500 w-[600px] mx-26'>

                    <div className=' flex  sm:flex-col md:flex-row   justify-center gap-5'>
                        <div className="name w-full ">
                            <h3>Name</h3>
                            <input type="text" placeholder='Enter your Name' className='px-4 py-2 text-lg text-gray-400 rounded  border-[1px] border-gray-400 w-full' />
                        </div>
                        <div className="email w-full">
                            <h3>email</h3>
                            <input type="text" placeholder='Enter your Name' className='px-4 py-2 text-lg text-gray-400 rounded  border-[1px] border-gray-400 w-full' />
                        </div>
                    </div>

                    <div className="textarea">
                            
                    </div>

                    <button></button>
                    </div>
                </form> */}


                <div className="max-w-3xl max-md:w-[100%] mx-auto bg-white shadow-md rounded-lg p-8">
                    <form className="space-y-6">
                        {/* Name and Email Row */}
                        <div className="flex flex-col md:flex-row gap-6">
                            {/* Name */}
                            <div className="flex-1">
                                <label className="block text-gray-700 font-medium mb-2">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            {/* Email */}
                            <div className="flex-1">
                                <label className="block text-gray-700 font-medium mb-2">
                                    Your Email
                                </label>
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                Message
                            </label>
                            <textarea
                                placeholder="Message"
                                rows="6"
                                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            ></textarea>
                        </div>

                        {/* Button */}
                        <div className="text-center">
                            <button
                                type="submit"
                                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
                            >
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    )
}

export default Contact
