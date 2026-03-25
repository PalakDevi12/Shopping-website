 import'./Contact.css'
import Footer from './Footer';
import Header from './Header';
function Contact(){
    return(
        <>
        <Header/><div class="contact-header">
    <h1>Contact Us</h1>
    <p>We’d love to hear from you! Get in touch for queries, feedback, or support.</p>
  </div>

  <div class="container contact-section">
    <div class="row g-4">
      
      <div class="col-md-6 col-12">
        <h3 style={{color:"#001f3f"}}>Send Us a Message</h3>
        
        <form>
          <div class="mb-3">
            <label class="form-label">Full Name</label>
            <input type="text" class="form-control" placeholder="Enter your name" required/>
          </div>
          <div class="mb-3">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-control" placeholder="Enter your email" required/>
          </div>
          <div class="mb-3">
            <label class="form-label">Message</label>
            <textarea class="form-control" rows="5" placeholder="Write your message..." required></textarea>
          </div>
          <button type="submit" className="btn btn-cols-1 btn-cols-sm-2 btn-cols-lg-4 w-25">
  Submit
</button>

        </form>
      </div>

      <div class="col-md-6 col-12">
        <h3 style={{color:"#001f3f"}}>Our Store Information</h3>
        <div class="info-box">
          <h5><i class="bi bi-geo-alt"></i> Address</h5>
          <p>123 Shoe Street, Fashion City, India</p>
        </div>
        <div class="info-box">
          <h5><i class="bi bi-telephone"></i> Phone</h5>
          <p>+91 98765 43210</p>
        </div>
        <div class="info-box">
          <h5><i class="bi bi-envelope"></i> Email</h5>
          <p>support@shoestore.com</p>
        </div>
      </div>
    </div>
  </div>

<Footer/>
        </>
    )
}
export default Contact;