
import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import Header from'./components/Header'
import  Footer  from './components/Footer'
import { Home } from './components/Home'
import About from './components/About'
import {BrowserRouter, Form, Route, Routes} from 'react-router-dom'
import Practise from './components/Practise'
import Card from './components/Card'
import State from './components/State'
import Cardclick from './components/Cardclick'
import Slidebar from './components/Sidebar'
import Controlstatement from './components/Controlstatement'
import Checkbox from './components/Checkbox'
import Radio from './components/Radio'
import Selecter from './components/Selecter'
import Formvaldiation from './components/Formvaldiation'
import Checkboxes from './components/Checkboxes'
import Forms from './components/Forms'
import Lists from './components/Lists'
import Input from './components/Input'
import Sideeffect from './components/Sideeffect'
import TaskSideeff from './components/TaskSideeff'
import Clock from './components/Clock'
import Styling from './components/Styling'
import InputAndPasswordCheck from './components/InputAndPasswordCheck'
import HeaderComponent from './components/HeaderComponent'
import UsernameContext from './components/USernameContext'
import HeaderNew from './components/HeaderNew'
import UserNameComp from './components/UserNameComp'
import AboutA from './components/AboutA'
import AboutB from './components/AboutB'
import AboutC from './components/AboutC'
import PageNotFound from './components/PageNotFound'
import Product from './components/Product'
import ProductDetails from './components/ProductDetails'
import Login from './components/Login'

function App() {
  
//     const [username,setUsername]=useState();

//   const url="https://randomuser.me/api/";
// const fetchData=async()=>{
//   const response= await fetch(url);
//   const result =await response.json();
//   console.log(result);
//   setUsername(result.results[0].name.first);
// }
// console.log("Username:",username);
// useEffect(()=>{
//   fetchData();
// },[])
  return (
    <>
    

{/* 28/oct
<UserNameComp.Provider value={username}>
  <div style={{backgroundColor:"lightgreen",padding:"20px"}}>
  <h1>App component</h1>
  <h2>Welcome:{username}</h2>
  <HeaderNew/>
</div>

</UserNameComp.Provider> */}




{/* contact api */}
    {/* <UsernameContext.Provider  value={username}>
      
<div style={{backgroundColor:"pink" , padding:"20px"}}>
  <h1>app component</h1>
  <HeaderComponent />
</div>
    </UsernameContext.Provider> */}







    {/* <Clock/> */}
    {/* <Styling/> */}
{/* <InputAndPasswordCheck/> */}
    {/* tody of state */}
    {/* <State/> */}
    {/* <Cardclick/> */}
   {/* <Slidebar/> */}
   {/* <Card/> */}
{/* <Controlstatement/> */}
{/* <Checkbox/> */}
{/* <Radio/> */}
{/* <Input/> */}
{/* <Selecter/> */}
{/* <Sideeffect/> */}
{/* <TaskSideeff/> */}
{/* <Task/> */}
{/* <Formvaldiation/> */}
{/* <Checkboxes/> */}
{/* <Forms/> */}
{/* <Lists/> */}
    {/* <Card title="comp1" description="this is computer1 image" src="comp1.jpg" alt="comp1"/>
        <Card title="comp2" description="this is computer1 image" src="comp2.jpg" alt="comp1"/>
    <Card src="comp.jpg"/> */}
{/* <Card/> */}

    {/* <Practise/> */}
    
  <BrowserRouter>
  <Routes>
    <Route path="/"element={<Home/>}/>
    <Route path="/Login" element={<Login/>}/>
    <Route path="/About"element={<About/>} >
        <Route  index element={<AboutA/>}/>
        <Route path="/About/AboutB" element={<AboutB/>}/>
        <Route path="/About/AboutC" element={<AboutC/>}/>
    </Route>

  <Route path='/Product' element={<Product/>}/>
  <Route path="/products/:ProductId" element={<ProductDetails/>}/>
<Route path="/*" element={<PageNotFound/>}/>

  </Routes>
  </BrowserRouter> 

    </>
  )
}

export default App
