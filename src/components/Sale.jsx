import Footer from "./Footer";
import Header from "./Header";
import { useState } from "react";

 function Sale (){
    const[isliked , setisLiked]=useState(false);
     const[isClick , setisClick]=useState(false);
     const[isClicks , setisClicks ]=useState(false);
    const[islikeds , setisLikeds]=useState(false);

function handlelike(){
    isliked ? setisLiked(false):setisLiked(true);
}
function cardClick(){
    isClick ? setisClick(false):setisClick(true);
}
function cardClicks(){
    isClicks ? setisClicks(false):setisClicks(true);
}
function likeds(){
    islikeds ? setisLikeds(false):setisLikeds(true);
}



    return(
        <>
        <Header/>
         <h1 class=" text-center">
         <span class="fw-bolder card-title">Sale</span></h1>
         <p className="ms-5">Product</p>
         <div className="ms-5 px-sm-5"> 
<button onClick={handlelike} style={{"border":"none","background":"none"}}>
            {isliked ? <img src="sale4.jpg" className="w-75" />:<img src="sale31.jpg" className="w-75" /> }    
         <p className="">Millie</p>
        <p className="text-decoration-line-through">$95.00</p>$76.50
        </button>
        <button onClick={cardClick} style={{"border":"none","background":"none"}}>
            {isClick ? <img src="sale2.avif" className="w-75" />:<img src="shop3.avif" className="w-75" /> }    
  <p className="">Jane</p>
<p className="text-decoration-line-through">$120.00</p>$102.00
        </button>
        <button style={{"border":"none","background":"none"}}>
            {<img src="shop2.avif" className="w-75" /> }    
          <p>Heidi</p>
          <p className="text-decoration-line-through">$92.00</p>$75.02
        </button>
         <button onClick={cardClicks} style={{"border":"none","background":"none"}}>
            {isClicks ? <img src="shop6.avif" className="w-75" />:<img src="shop5.avif" className="w-75" /> }    
          <p className="">Paige</p>
        <p className="text-decoration-line-through">$90.00</p>$75.00
        </button>
         <button onClick={likeds}  className=" mt-5"style={{"border":"none","background":"none"}}>
            {islikeds ? <img src="shop12.jpg" className="w-75 " />:<img src="shop1.avif" className="w-75 " /> }    
          <p className="">magya</p>
        <p className="text-decoration-line-through">$90.00</p>$75.00
        </button>
         </div>
                 <Footer/>

        
        </>
    )
  }

 export default Sale;


{/* <div className="container ">
  <div className="row">
    <div className="col-3">
<img src="sale.avif" alt="" srcset="" className="" />

<p className="">Millie</p>
<p className="text-decoration-line-through">$95.00</p>$76.50
    </div>
    <div className="col-3">
      <img src="shop5.avif" alt="" srcset="" />
      <p className="">Jane</p>
<p className="text-decoration-line-through">$120.00</p>$102.00
    </div>
      <div className="col-3">
        <img src="sale2.avif" alt="" className='' />
        <p>Heidi</p>
        <p className="">$85.00</p>
      </div>
      <div className="col-3">
        <img src="shop1.avif" alt=""  />
        <p className="">Paige</p>
        <p className="text-decoration-line-through">$90.00</p>$75.00
      </div>
  </div>
</div>
<Footer/>
        </>
    )
 } */}
  


