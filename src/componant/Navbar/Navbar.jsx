import React from 'react';
import logoImg from "../../assets/5850276.png"

const Navbar = () => {
    return (
        <div className='max-w-[1600px] mx-auto '>
            <div className="navbar bg-base-100 shadow-sm rounded-2xl">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a className='hover:bg-emerald-300'>Home</a></li>
        <li><a className='hover:bg-emerald-300'>Faculty</a></li>
        <li><a className='hover:bg-emerald-300'>Students</a></li>
        <li><a className='hover:bg-emerald-300'>Contact</a></li>
        
        
      </ul>
    </div>
    <a className="p-5 flex gap-4 text-2xl font-bold items-center"><img className='w-[50px] h-[50px]' src={logoImg} alt="" />PH University</a>
  </div>
  <div className="navbar-end mr-15 hidden lg:flex">
    <ul className="menu menu-horizontal px-1 text-xl ">
      
      <li><a className='hover:bg-emerald-300'>Home</a></li>
      <li><a className='hover:bg-emerald-300'>Faculty</a></li>
      <li><a className='hover:bg-emerald-300'>Students</a></li>
      <li><a className='hover:bg-emerald-300'>Contact</a></li>
      
    </ul>
  </div>
  <a className="btn  text-xl rounded-lg hover:bg-emerald-300">+ New Assignment</a>
 
</div>
        </div>
    );
};

export default Navbar;