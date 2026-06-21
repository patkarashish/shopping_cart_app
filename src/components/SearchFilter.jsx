//import React from 'react'
import { Search } from 'lucide-react'

const SearchFilter = ({searchTerm,setSearchTerm}) => {
  return (
    <>
      <div className=' p-5 bg-gray-900 rounded-2xl shadow-xl border border-cyan-800  '>

        <div className='flex items-center border border-gray-700  rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-orange-600/50 transition duration-300 bg-gray-800 shadow-lg shadow-cyan-500/20'>

         <Search className='w-5 h-5 text-gray-500 ml-4 shrink-0'/>
          <input 
          value={searchTerm}
          onChange={(e)=>setSearchTerm(e.target.value)}
          type='text'
          placeholder='Search Product................' 
          className='p-3 outline-none w-full text-white bg-gray-800 text-base font-medium '/>
          
        </div>
      </div>
    </>
  )
} 

export default SearchFilter