import'./Footer.css'
function Footer(){
    return(
        <>
        <footer>
    <div class="footer-container">
      
      <div class="footer-section">
        <h3>ShoeStore</h3>
        <p>Your one-stop shop for trendy, stylish, and comfortable shoes. Walk with confidence!</p>
      </div>

      <div class="footer-section">
        <h3>Quick Links</h3>
        <ul>
          <li><a href="#">Women's Shoes</a></li>
          <li><a href="#">Kids' Shoes</a></li>
          <li><a href="#">New Arrivals</a></li>
          <li><a href="#">Sale</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h3>Customer Service</h3>
        <ul>
          <li><a href="#">Contact Us</a></li>
          <li><a href="#">FAQs</a></li>
          <li><a href="#">Shipping & Returns</a></li>
          <li><a href="#">Track Order</a></li>
          <li><a href="#">Size Guide</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h3>Follow Us</h3>
        <div class="social-icons">
          <a href="#"><i class="fab fa-facebook"></i></a>
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
          <a href="#"><i class="fab fa-youtube"></i></a>
        </div>
      </div>

    </div>

    <div class="footer-bottom">
      © 2025 ShoeStore. All rights reserved.
    </div>
  </footer>


        </>
    )
}
export default Footer;