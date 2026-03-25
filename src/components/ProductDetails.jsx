import'./Shops.css'

import { Link, useParams } from 'react-router-dom'
import ProductList from './ProductList';
import Footer from './Footer';
import Header from './Header';  

const ProductDetails = () => {
   const products = ProductList
    const {productID} = useParams();
    console.log(productID);
    const product = products.find((prod) => prod.id === Number(productID));
  return (
    <>
    <Header />
    <div>ProductDetails</div>
    <div className="card abc-card text-center" style={{width: "18rem"}} key={product.id}>
                    <img src={product.img} className="card-img-top w-100" alt={product.name} />
                    <div className="card-body">
                        <h5 className="card-title">{product.name}</h5>
                        <p className="card-text">{product.description}</p>
                        <Link to="/cart" className="abc-btn"
                        style={{
                            backgroundColor : "rgb(196, 131, 33)"
                        }}>Add to Cart</Link>
                    </div>
                </div>
                
                <Footer />
                </>
  )
}

export default ProductDetails