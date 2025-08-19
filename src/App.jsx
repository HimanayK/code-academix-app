import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import RootLayout from './layout/RootLayout'
import Home from './pages/Home'
import Tutorials from './pages/Tutorials'
import Courses from './pages/Courses'
import Examples from './pages/Examples'
import Python from './components/Python'
import SQL from './components/SQL'
import R from './components/R'
import HTML from './components/HTML'
import CSS from './components/CSS'
import JavaScript from './components/JavaScript'
import TypeScript from './components/TypeScript'
import Java from './components/Java'
import C from './components/C'
import CPlusPlus from './components/CPlusPlus'
import CHash from './components/CHash'
import Go from './components/Go'
import Kotlin from './components/Kotlin'
import Swift from './components/Swift'
import DSA from './components/DSA'
import NumPy from './components/NumPy'
import Pandas from './components/Pandas'
import Rust from './components/Rust'
import Ruby from './components/Ruby'
import Login from './components/ui/Login/Login'
import Signup from './components/ui/Signup/Signup'

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout/>}>
        <Route index element={<Home/>} />
        <Route path='/tutorials' element={<Tutorials/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/examples' element={<Examples/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>


        <Route path='/python' element={<Python/>}/>
        <Route path='/sql' element={<SQL/>}/>
        <Route path='/r' element={<R/>}/>
        <Route path='/html' element={<HTML/>}/>
        <Route path='/css' element={<CSS/>}/>
        <Route path='/javascript' element={<JavaScript/>}/>
        <Route path='/typescript' element={<TypeScript/>}/>
        <Route path='/java' element={<Java/>}/>
        <Route path='/c' element={<C/>}/>
        <Route path='/c++' element={<CPlusPlus/>}/>
        <Route path='/c-sharp' element={<CHash/>}/>
        <Route path='/go' element={<Go/>}/>
        <Route path='/kotlin' element={<Kotlin/>}/>
        <Route path='/swift' element={<Swift/>}/>
        <Route path='/dsa' element={<DSA/>}/>
        <Route path='/numpy' element={<NumPy/>}/>
        <Route path='/pandas' element={<Pandas/>}/>
        <Route path='/rust' element={<Rust/>}/>
        <Route path='/ruby' element={<Ruby/>}/>
      </Route>
    )
  )

  return (
    <RouterProvider router={router} />
  )
}

export default App
