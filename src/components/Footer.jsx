import React from 'react'
import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer>
    <div className='bg-black text-white py-8'>
      <div className='border-t border-gray-600 pt-4 flex flex-col text-center md:flex-col'>
        <p className='text-gray-400'>
            Copyright © {new Date().getFullYear()} | Designed by Lawal Sufyan

        </p>
        <div className='flex justify-center space-x-4 my-4  md:my-4  '>
            <a href='#' className='text-gray-400 hover:text-white'>
                <FaGithub />
            </a>
            <a href='#'className='text-gray-400 hover:text-white'>
                <FaTwitter />
            </a>
            <a href='#' className='text-gray-400 hover:text-white'>
                <FaLinkedin />
            </a>
            <a href='#'className='text-gray-400 hover:text-white'>
                <FaFacebook />
            </a>
        </div>
      </div>
    </div>
    </footer>
  )
}

export default Footer
