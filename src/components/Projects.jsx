import React from 'react'
import bmicalculator from "../assets/bmicalculator.png"
import house  from "../assets/house.jpg"
import foodweb from "../assets/food-web.jpeg"
import dashboard from "../assets/dashboard.jpg"


const projects = [
    {
        id: 1,
        name:"BmiCalculator",
        image:bmicalculator,
        github:"https://algazaly.github.io/BmiCalculator/",

    },
    {
        id:2,
        name: "Housebuilding",
        image:house,
        github:"https://dashboardyemi.netlify.app/",

    },
    {
        id:3,
        name: "Dashboard",
        image: dashboard,
        github:"https://flourishing-clafoutis-c7c240.netlify.app/",

    },
    {
        id:4,
        name: "Food-web",
        image:foodweb,
        github:"https://creative-centaur-a8c5c3.netlify.app/"

    },
];



const Projects = () => {

    

  return (
    <div className='bg-black text-white py-20' id='projects'>
      <div className='container mx-auto px-8 md:px-16 lg:px-24'>
        <h2 className='text-4xl font-bold text-center mb-12'>Projects</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {projects.map((project) => (
              <div key={project.id} className='bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105'>
                <img src={project.image} alt="" className='rounded-lg mb-4 w-full h-48 object-cover' />
                <h3 className='text-2xl font-bold mb-2'>{project.name}</h3>
                <a href={project.github} className='inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full' target='_blank' rel='noopener noreferrer'>Github</a>
              </div>
            
                
            ))}

        </div>
        </div>
        </div>
  )
}

export default Projects
