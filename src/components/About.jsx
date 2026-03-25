
import'./About.css'
import { Link, Outlet } from 'react-router-dom';
import Footer from './Footer';
import Header from './Header';
function About(){
    return(
        <>
        <Header/>
       <div className="about">
      <div className="row">
  <div className="col-sm-6 mb-3 mb-sm-0">
    <div className="card mt-5 ms-5 mb-5" >
      <div className="card-body text-center mt-2 mb-2">
        <h5 className="card-title fw-bold" >About Maniere</h5>
        <p className="card-text">I'm a paragraph. Click here to add your own text and edit <br /> me.It’s easy. Just click “Edit Text” or double click me to add <br /> your own content and make changes to the font.  Feel free  <br />to drag and drop me anywhere  you like on your page.I’m a  <br />great place for you to tell a story and let your users <br /> know a little more about you.</p>
       <p className="card-text ">This is a great space to write a long text about your company  <br />and your services. You can use this space to go into a little <br /> more detail about your company. Talk about your team and what  <br />services you provide. Tell your visitors the story of  how you came <br /> up with the idea  for your business and what  makes you different  <br />from your  competitors. Make your company stand out  and show  <br />your visitors who you are</p>
      </div>
    </div>
  </div>
  <div className="col-sm-6">
    <div className="card mt-5 me-5">
      <div className="card-body mt-2 mb-3">
        <h5 className="card-title text-center">Handcrafted in Italy</h5>
        <p className="card-text text-center">I'm a paragraph. Click here to add your own text and edit <br /> me. It’s easy. Just click “Edit Text” or double click me to add <br />  your own content and make changes to the font. I’m a great  <br />place for you to tell a story and let your users know a little  <br />more about you.</p>
 <button className='Home-btn'>
                            <Link to="/Shop" className="home">Shop Collection</Link></button>
                    </div>      
    </div>
  </div>
</div>
</div>
{/* 
<ul>
<li className='nav-item'>
  <Link className='nav-item'style={{textDecoration:"none", color:"black"}} to="" >About1</Link>
</li>
<li className='nav-item'>
<Link className='nav-item' style={{textDecoration:"none", color:"black"}}to="/About/About2">About2</Link>
</li>
<li className='nav-item'>
<Link className='nav-item'style={{textDecoration:"none", color:"black"}} to="/About/About3">About3</Link>
</li>
</ul>
<Outlet/>
<br /> */}
<Footer/>
        </>
    )
}
export default About;