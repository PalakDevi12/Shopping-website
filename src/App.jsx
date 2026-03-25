
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from  './components/Header'
import Home from './components/Home'
import Footer from'./components/Footer'
import About from './components/About'
import Contact from './components/Contact'
import {BrowserRouter, Route,Routes} from 'react-router-dom'
import Sale from './components/Sale'
import Products from './components/Products'
import ProductDetails from './components/ProductDetails'
import LogIn from './components/LogIn'

function App() {

  return (
    <>

            <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/About"element={<About/>}/>
                <Route path="/Sale" element={<Sale/>}/>
                <Route path="/Contact" element={<Contact/>}/>
                 <Route path="/products" element={<Products/>} />
                        <Route path="/products/:productID" element={<ProductDetails/>} />
                        <Route  path="/LogIn" element={<LogIn/>}/>
                        {/* </Route> */}
              </Routes>
            </BrowserRouter> 
           
    </>
  )
}

export default App;
