import React from 'react'

const About = () => {
  return (
    <div className='bg-black text-white py-20' id='about'>
      <div className='container mx-auto px-8 md:px-16 lg:px-24'>
        <h2 className='text-4xl font-bold text-center mb-12'>About Me</h2>
        <div>
            <div >
            <p className='text-lg mb-8'>
                I’m a frontend developer who loves transforming ideas into beautiful, responsive web experiences. I work with HTML, CSS, JavaScript,Typescript, React, Tailwind CSS, and Next.js to craft clean designs, smooth interactions, and intuitive user interfaces that stand out on any device.
            </p>
            <div className='space-y-4'>
               <div className='flex items-center'>
                <label htmlFor="htmlandcss" className='w-2/12'>HTML & CSS</label>
                <div className='grow bg-gray-800 rounded-full h-2.5'>
                    <div className='bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-10/12'>

                    </div>
                </div>

               </div>
            </div>
            <div className='space-y-4'>
               <div className='flex items-center'>
                <label htmlFor="javascript" className='w-2/12'>JAVASCRIPT & TYPESCRIPT</label>
                <div className='grow bg-gray-800 rounded-full h-2.5'>
                    <div className='bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-10/12'>

                    </div>
                </div>

               </div>
            </div>
            <div className='space-y-4'>
               <div className='flex items-center'>
                <label htmlFor="reactjs" className='w-2/12'>REACT JS</label>
                <div className='grow bg-gray-800 rounded-full h-2.5'>
                    <div className='bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-9/12'>

                    </div>
                </div>

               </div>
            </div>
            <div className='space-y-4'>
               <div className='flex items-center'>
                <label htmlFor="nextjs" className='w-2/12'>NEXT JS</label>
                <div className='grow bg-gray-800 rounded-full h-2.5'>
                    <div className='bg-gradient-to-r from-green-400 to-blue-500 h-2.5 rounded-full transform transition-transform duration-300 hover:scale-105 w-8/12'>

                    </div>
                </div>

               </div>
            </div>

            </div>
        </div>
      </div>
    </div>
  )
}

export default About
