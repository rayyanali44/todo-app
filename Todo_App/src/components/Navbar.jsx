import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='flex justify-around items-center p-3 text-white bg-purple-600'>
        <div className="logo text-3xl font-bold">iTodo</div>
        <ul className='flex gap-20'>
            <li className='cursor-pointer hover:scale-105 font-bold transition-all duration-300'>Home</li>
            <li className='cursor-pointer hover:scale-105 font-bold transition-all duration-300'>My Tasks</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
