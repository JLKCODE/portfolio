import React from 'react'
import { navLinks } from '../constants'

const NavBar = () => {
  return (
    <header> 
        <nav>
    

            <img src="/brand.png" alt="Brand logo"  className="w-50 h-auto" />
            <ul>
                {navLinks.map (({label})=>(
                    <li key={label}>
                        <a href={label}>{label}</a>
                    </li>
                ))}

            </ul>
            <div className="flex items-center">
          <button className="p-2">
            <img 
              src="/search.png" 
              alt="Search" 
              className="h-[1em] w-[1em] object-contain" 
            />
          </button>
        </div>
        </nav>
    </header>
  )
}

export default NavBar
