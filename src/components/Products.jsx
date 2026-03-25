import'./Shops.css'
import { Link, Outlet } from 'react-router-dom'
import ProductList from './ProductList'
import Header from './Header'
import Footer from './Footer'

const Products = () => {
    const products = ProductList;
           
  return (
    <>
    <Header />
 
    <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "10px",
        justifyContent: "space-evenly",
        alignItems: "center",
        flexWrap: "wrap",
        // margin: "20px 0 50px 0"
    }}>
        
    {
        products.map((product)=>{
            return (
           
                <div className="card abc-card text-center" style={{width: "18rem",margin:"40px",gap:"40px"}} key={product.id}>
                    <img src={product.img} className="card-img-top w-100" alt={product.name} />
                    <div className="card-body">
                        <h5 className="card-title">{product.name}</h5>
                        <p className="card-text">{product.description}</p>
                        <Link to={`/products/${product.id}`} className="abc-btn"
                        style={{
                            backgroundColor : "rgb(196, 131, 33)"
                        }}>View Details</Link>
                    </div>
                </div>
               
            )
        })
    }
   
   </div>
    <Footer />
    </>
  )
}

export default Products