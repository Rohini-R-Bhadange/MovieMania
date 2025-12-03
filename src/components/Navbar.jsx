import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <nav>
        <div className='bg-[#eaa4a4] flex justify-center border-transparent shadow-md p-4 mx-80 mt-10 rounded-3xl gap-15'>

          <button className='text-gray-50 relative
                             after:content-[""] after:absolute after:left-0 after:-bottom-1
                             after:h-[2px] after:w-0 after:bg-white
                             after:transition-all after:duration-300
                             hover:after:w-full hover:text-white'>
            <Link to='/'>Home</Link>
          </button>

          <button className='text-gray-50 relative
                             after:content-[""] after:absolute after:left-0 after:-bottom-1
                             after:h-[2px] after:w-0 after:bg-white
                             after:transition-all after:duration-300
                             hover:after:w-full hover:text-white'>
            <Link to='/movies'>Movies</Link>
          </button>

          <button className='text-gray-50 relative
                             after:content-[""] after:absolute after:left-0 after:-bottom-1
                             after:h-[2px] after:w-0 after:bg-white
                             after:transition-all after:duration-300
                             hover:after:w-full hover:text-white'>
            <Link to='/dashboard'>Dashboard</Link>
          </button>

          <button className='text-gray-50 relative
                             after:content-[""] after:absolute after:left-0 after:-bottom-1
                             after:h-[2px] after:w-0 after:bg-white
                             after:transition-all after:duration-300
                             hover:after:w-full hover:text-white'>
            <Link to='/profile'>Profile</Link>
          </button>

        </div>
      </nav>
    </div>
  )
}

export default Navbar