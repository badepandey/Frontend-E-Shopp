import React from 'react'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Home from './Home'
import Footer from './Footer'
import About from './About'
import Shop from './Shop'
import Contact from './Contact'
import Checkout from './Checkout'
import Cart from './Cart'
import AdminHome from './Admin/AdminHome'
import AdminMaincategory from './Admin/AdminMaincategory'
import AdminAddMaincategory from './Admin/AdminAddMaincategory'
import Login from './Login'
import Signup from './Signup'

export default function App() {
  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/shop' element={<Shop/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/checkout' element={<Checkout/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/sign-up' element={<Signup/>}/>






        <Route path='/admin-home' element={<AdminHome/>}/>
        <Route path='/admin-maincategories' element={<AdminMaincategory/>}/>
        <Route path='//admin-add-maincatagory' element={<AdminAddMaincategory/>}/>
        
    </Routes>
    </BrowserRouter>
    <Footer/>
    </>
  )
}
