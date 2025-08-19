import React, { useEffect, useState } from 'react'
import { BiSearch } from 'react-icons/bi'
import { NavLink, useNavigate } from 'react-router-dom'
  import { toast } from 'react-toastify';


const Navbar = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("user"));
    // Listen for login/logout changes from other tabs
    window.addEventListener("storage", () => {
      setIsLoggedIn(!!localStorage.getItem("user"));
    });
  }, []);

  const handleLogout = () => {
    toast.success('Logged out successfully');
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <div className='w-full flex gap-5 justify-around p-2 px-40 shadow-md fixed top-0 bg-white z-100  max-md:flex-col max-md:w-full max-md:items-start max-md:px-5 max-xl:gap-1 max-xl:justify-evenly max-xl:px-5 max-md:min-w-sm'>
        <NavLink to="/" className=''><div className='flex hover:animate-pulse'><span className='text-3xl text-blue-900 font-bold relative bottom-2.5'>C</span><h2 className=' text-blue-900 font-medium'>odeAcademix</h2></div></NavLink>
        <NavLink to="/tutorials" className='hover:text-lg hover:font-medium'>Tutorials</NavLink>
        <NavLink to="/examples" className='hover:text-lg hover:font-medium'>Examples</NavLink>
        <NavLink to="/courses" className='hover:text-lg hover:font-medium'>Courses</NavLink>
        <div className='flex gap-1.5'>
            <span className='flex justify-center items-center text-2xl max-xl:text-lg hover:text-3xl hover:font-medium'><BiSearch/></span>
        <input type='text' placeholder='Search tutorials & examples' className='w-80 outline-none text-lg max-xl:w-50 max-xl:text-base' />
        </div>
        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className='border border-red-900 px-1.5 py-1 rounded-md bg-red-50 hover:bg-red-100 text-red-900 font-medium max-xl:text-sm max-xl:px-1'
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className='border border-blue-900 px-1.5 py-1 rounded-md bg-blue-50 hover:bg-blue-100 hover:text-lg hover:font-medium text-blue-900 font-medium max-xl:text-sm max-xl:px-1'
          >
            Login to Pro
          </button>
        )}
    </div>
  )
}

export default Navbar