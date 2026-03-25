import { Link, NavLink } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
import'./Home.css'

function Home(){
    return(
        <>
        <Header/>
        {/* hero */}
  <div className="home-bar">

     <img src="/shoes.avif" className='w-100'/>

  </div>
        <div className="home">
            <div className="container">
                <div className="row">

                    <div className="col-6">
                    <p className='Home-text fw-bold pt-3'>Sustainable Artisanal Footwear</p>
                    <button className='Home-btn'>
                            <Link to="/Shop" className="home">Shop Collection</Link>
                            </button>
                    </div>
                    
                    <div className="col-6 pt-3 pb-4">
                        <div id="carouselExampleInterval" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active" data-bs-interval="10000">
      <img src="slider1.jpg" class="d-block w-75" alt="..."/>
    </div>
    <div class="carousel-item" data-bs-interval="2000">
      <img src="slider2.jpg" class="d-block w-75" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src="slider3.jpg" class="d-block w-75" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
                     </div>
                </div>
            </div>
        </div>
       
        <Footer/>
        </>
    )
}
export default Home;