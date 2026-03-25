 import'./LogIn.css'
import Footer from "./Footer";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";



const LogIn=()=>{
    const Navigate= useNavigate();
    const[data,setData]=useState({
        name:"",
        email:"",
        password:"",
        confirmpassword:"",

    })

    function inputData(e){
        setData({...data,
            [e.target.name]: e.target.value
        })

        console.log(data);
    }

    function validate(data){

        if(data.name.length < 3){
            alert("name must be  atleast 3 character s long");
            return false;

        }
        if(data.email.includes("@")===false)
        {
           alert("email must containe @")
           return false;
        }
        if(data.password.length < 8)
        {
            alert("password must be atleast 8 character long");
        
            return false;
        }
        if (data.password !== data.confirmpassword) {
         alert("Passwords do not match");
         return false;
        }


        else{
             return true;

        }
    }

    function handleSubmit(e){
        e.preventDefault();
        if(validate(data)==true){
            alert("form submitted sucessfully")
            Navigate("/Index");
        }
        else{
            alert("form submission failed");
        }
    }
    return(
        <>
        <Header/>
         <div className="container-fluid ">
    <div className="row">
      {/* <div className="col-lg-6 col-12">
         <img src="/shoes.avif" className="img-fluid w-100" alt="Contact"/>
      </div> */}
      <div className="col-lg-12 col-12 text-center  text-white ps-5 mb-4 fs-5 w-100">
      

 <form noValidate  onSubmit={handleSubmit}
         style={{display:"flex" , flexDirection :"column", margin:"0 auto", marginTop:"60px", maxWidth:"450px", gap:"5px", padding:"20px", backgroundColor:"beige", boxShadow:"0 0 10px 0.5px gray", borderRadius:"10px"}}>
        <h3 style={{color: "rgb(70, 59, 59)", alignSelf:" center", margin:"10px"}}>LOGIN </h3>

            <label htmlFor="name" style={{color: "rgb(70, 59, 59)", margin:"10px"}}>Name:</label>
            <input style={{border:"none",backgroundColor:"rgba(46, 29, 29, 0.6)", color:"beige",borderRadius:"5px"}} type="text" name="name" id="name" onChange={inputData}/> 
            <br/>
            <label htmlFor="email" style={{color: "rgb(70, 59, 59)", margin:"10px"}}>Email:</label>
            <input style={{border:"none",backgroundColor:"rgba(46, 29, 29, 0.6)", color:"beige",borderRadius:"5px"}} type="email" name="email" id="email" onChange={inputData}/> 
            <br/>
            <label htmlFor="password" style={{color: "rgb(70, 59, 59)", margin:"10px"}}> Password:</label>
            <input style={{border:"none" ,backgroundColor:"rgba(46, 29, 29, 0.6)", color:"beige",borderRadius:"5px"}} type="password" name="password" id="password" onChange={inputData}/> 
            <br/>
            
            <label htmlFor="confirmpassword" style={{color:"rgb(70, 59, 59)", margin:"10px"}}>Confirm Password:</label>
            <input style={{border:"none",backgroundColor:"rgba(46, 29, 29, 0.6)", color:"beige",borderRadius:"5px"}} type="password" name="confirmpassword" id="confirmpassword" onChange={inputData}/> 
            <br/>
            
            <button  type="submit" style={{backgroundColor:"rgb(70, 59, 59)" ,padding:"5px 10px", color:"white", width:"30%", alignSelf:"center", border:"none", borderRadius:"5px"}}>Submit</button>

            
            
        </form>
        <br />



         </div>
        </div>
        </div>
        <Footer/>
         </>
    )
}

export default LogIn;