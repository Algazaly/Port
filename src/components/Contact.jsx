import React from 'react'
import { FaEnvelope, FaPhone, FaWhatsapp  } from "react-icons/fa";


const Contact = () => {
  return (
    <div className='bg-black text-white py-20' id='contact'>
      <div className='container mx-auto px-8 md:px-16 lg:px-24'>
        <h2 className='text-4xl font-bold text-center mb-12'>Contact Me</h2>
        <div >
            <div className='text-center mb-12'>
                <h3 className='text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 mb-4'>Let's Talk</h3>
                <p>I am open to discussing web development projects.</p>
                <div className='mt-4 bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded'>
                <div className='mb-4 mt-8 '>
                    <FaEnvelope className='inline-block text-green-400 mr-2'></FaEnvelope>
                    <a href='mailto:lawalgazalysufyan@gmail.com' className='hover:underline'>
                        lawalgazalysufyan@gmail.com
                    </a>

                </div>
                 <div className='mb-4 mt-8'>
                    <FaEnvelope className='inline-block text-green-400 mr-2'></FaEnvelope>
                    <a href='mailto:lawal.sufyan@yahoo.com' className='hover:underline'>
                        lawal.sufyan@yahoo.com
                    </a>

                </div>
                <div className='mb-4 mt-8'>
                    <FaPhone className='inline-block text-green-400 mr-2'></FaPhone>
                    <span>+2349032842694</span>

                </div>
                <div className='mb-4 mt-8'>
                    <FaWhatsapp className='inline-block text-green-400 mr-2'></FaWhatsapp>
                    <span>+2348081833234</span>

                </div>
                </div>
               
            </div>
            
            </div>
            </div>
            </div>

  )
}

export default Contact
