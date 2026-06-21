import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className='bg-gray-950 text-gray-500 text-center p-6 border border-t border-gray-800 mt-8 flex gap-2 justify-center items-center'>
        <p className='text-sm'>&copy; 2025</p>
        <span>
          AshTech Labs. All Rights Reserved. |
          <span className='text-orange-700 font-semibold'> Advanced E-commerce Simulation.</span>
        </span>
      </footer>
    </div>
  )
}

export default Footer