import React from 'react'
import { CgHashtag } from 'react-icons/cg'
import { DiJava } from 'react-icons/di'
import { FaDatabase } from 'react-icons/fa'
import { SiC, SiCplusplus, SiCss3, SiGo, SiHtml5, SiJavascript, SiKotlin, SiNumpy, SiPandas, SiPython, SiR, SiRuby, SiRust, SiSwift, SiThealgorithms, SiTypescript } from 'react-icons/si'
import { NavLink } from 'react-router-dom'

const Home = () => {
  return (
    <>
    <div className='flex flex-col justify-center items-center w-7xl mx-auto relative top-14 max-md:top-38 max-md:items-start max-md:pl-3 max-md:min-w-sm max-xl:w-2xl max-md:w-sm'>
      <p className='text-4xl font-bold text-gray-800 mt-16 mb-9 max-md:text-2xl max-xl:text-center'>Learn coding for free</p>
      <div className='flex flex-row flex-wrap gap-8  justify-center items-center py-4 max-md:mb-15'>
        <NavLink to="/python">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300  bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiPython/></div>
          <p className='hover:text-lg hover:font-medium'>Python</p>
        </div>
        </NavLink>

        <NavLink to="/sql">
        <div  className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><FaDatabase/></div>
          <p className='hover:text-lg hover:font-medium'>SQL</p>
        </div>
        </NavLink>

        <NavLink to="/r">
        <div  className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiR/></div>
          <p className='hover:text-lg hover:font-medium'>R</p>
        </div>
        </NavLink>

        <NavLink to="/html">
        <div  className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiHtml5/></div>
          <p className='hover:text-lg hover:font-medium'>HTML</p>
        </div>
        </NavLink>
        <NavLink to="/css">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiCss3/></div>
          <p className='hover:text-lg hover:font-medium'>CSS</p>
        </div>
        </NavLink>

        <NavLink to="/javascript">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiJavascript/></div>
          <p className='hover:text-lg hover:font-medium'>JavaScript</p>
        </div>
        </NavLink>

        <NavLink to="/typescript">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiTypescript/></div>
          <p className='hover:text-lg hover:font-medium'>TypeScript</p>
        </div>
        </NavLink>

        <NavLink to="/java">
       <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
           <div className='border-1  border-gray-300 p-1'><DiJava/></div>
          <p className='hover:text-lg hover:font-medium'>Java</p>
        </div>
        </NavLink>

        <NavLink to="/c">
       <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
         <div className='border-1  border-gray-300 p-1'><SiC/></div> 
          <p className='hover:text-lg hover:font-medium'>C</p>
        </div>
        </NavLink>

        <NavLink to="/c++">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiCplusplus/></div>
          <p className='hover:text-lg hover:font-medium'>C++</p>
        </div>
        </NavLink>

        <NavLink to="/c-sharp">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><CgHashtag/></div>
          <p className='hover:text-lg hover:font-medium'>C#</p>
        </div>
        </NavLink>

        <NavLink to="/go">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiGo/></div>
          <p className='hover:text-lg hover:font-medium'>Go</p>
        </div>
        </NavLink>

        <NavLink to="/kotlin">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiKotlin/></div>
          <p className='hover:text-lg hover:font-medium'>Kotlin</p>
        </div>
        </NavLink>

         <NavLink to="/swift">
       <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiSwift/></div>
          <p className='hover:text-lg hover:font-medium'>Swift</p>
        </div>
        </NavLink>

        <NavLink to="/dsa">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiThealgorithms/></div>
          <p className='hover:text-lg hover:font-medium'>DSA</p>
        </div>
        </NavLink>

        <NavLink to="/numpy">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiNumpy/></div>
          <p className='hover:text-lg hover:font-medium'>NumPy</p>
        </div>
        </NavLink>

        <NavLink to="/pandas">
       <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiPandas/></div>
          <p className='hover:text-lg hover:font-medium'>Pandas</p>
        </div>
        </NavLink>

        <NavLink to="/rust">
       <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiRust/></div>
          <p className='hover:text-lg hover:font-medium'>Rust</p>
        </div>
        </NavLink>

        <NavLink to="/ruby">
        <div className='w-40 flex gap-2 justify-start items-start font-medium text-base outline-none py-3 pl-2 pr-14 shadow-md  border-1  border-gray-300 bg-white'>
          <div className='border-1  border-gray-300 p-1'><SiRuby/></div>
          <p className='hover:text-lg hover:font-medium'>Ruby</p>
        </div>
        </NavLink>
      </div>
    </div>
        <div className='flex flex-col items-center mt-27 rounded-t-full rounded-bl-4xl max-md:min-w-sm shadow-2xl' style={{width: '100%', height:'300px', borderTopLeftRadius: '50%', borderTopRightRadius: '50%', backgroundColor: '#FFF4E7'}}>
          <div className=' flex justify-center items-center mt-12'>
            <div className='flex'><span className='text-3xl text-blue-900 font-bold relative bottom-2.5'>C</span><h2 className=' text-blue-900 font-medium'>odeAcademix</h2></div>
          </div>
          <p className='mt-5 font-bold text-3xl max-md:text-base'>Learn by Doing with CodeAcademix</p>
          <p className='w-2xl mt-5 text-center text-lg font-semibold max-md:text-sm max-md:max-w-sm'>CodeAcademix is a hands-on coding platform that helps you build real skills through interactive lessons, practice challenges, and step-by-step guidance ᯓ➤ all in one place.</p>
        </div>

    </>
    
  )
}

export default Home