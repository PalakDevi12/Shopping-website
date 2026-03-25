import './Header.css';
import { Link ,NavLink} from 'react-router-dom';

function Header() {
  return (
    <>
      <div className="top-bar">
        <i className="bi bi-search"></i>
        <div className="header">Shipping Worldwide</div>
        <div className="header-icon">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-instagram"></i>
        </div>
      </div>

      <nav className="navbar">
        <input type="checkbox" id="menu-toggle" />
        <label htmlFor="menu-toggle" className="menu-icon">
          <i className="bi bi-list " ></i>
        </label>

        <div className="logo">
          <h1>/ M A N I È R E</h1>
          <p>Handmade designer shoes</p>
        </div>

        <div className="nav-links">
           <NavLink className={({isActive})=>isActive ? "nav-links active-link":"nav-link"} to="/">Home </NavLink>

           <NavLink className={({isActive})=>isActive ? "nav-links active-link":"nav-link"} to="/About">About </NavLink>
           <NavLink className={({isActive})=>isActive ? "nav-links active-link":"nav-link"} to="/Contact">Contact </NavLink>
           <NavLink className={({isActive})=>isActive ? "nav-links active-link":"nav-link"} to="/Sale">Sale</NavLink>
  <NavLink className={({isActive})=> isActive ? "nav-link active-link" : "nav-link"} to="/products"> Products</NavLink>    
      </div>

        <div className="icons">
  <NavLink className={({isActive})=> isActive ? "nav-link active-link" : "nav-link"} to="/LogIn">Log In </NavLink>    
          <a href="#"><i className="bi bi-heart-fill"></i></a>
          <i className="bi bi-handbag-fill"></i>
        </div>
      </nav>
    </>
  );
}

export default Header;
