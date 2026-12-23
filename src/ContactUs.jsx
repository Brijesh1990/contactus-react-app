import React from "react";
function ContactUs()
{ 
    return(
    <>
     <div className="contact-container">
  {/* Left Grid: Address & Map */}
  <div className="contact-info">
    <h2>Get In Touch</h2>
    <p>
      Have any questions? We'd love to hear from you. Contact us using the
      details below.
    </p>
    <div className="info-item">
      <h4>📍 Our Address</h4>
      <p>
        123 Business Street,
        <br />
        Surat, Gujarat, India
      </p>
    </div>
    <div className="info-item">
      <h4>📞 Phone Number</h4>
      <p>+91 98765 43210</p>
    </div>
    <div className="info-item">
      <h4>✉ Email Address</h4>
      <p>info@example.com</p>
    </div>
    {/* Google Map */}
    <iframe
      className="map"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d236295.74747474017!2d70.65647915560294!3d22.273403803074025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959c98ac71cdf0f%3A0x76dd15cfbe93ad3b!2sRajkot%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1798008082759!5m2!1sen!2sin"
      allowFullScreen=""
      loading="lazy"
    ></iframe>
  </div>
  {/* Right Grid: Contact Form */}
  <div className="contact-form">
    <h2>Contact Us</h2>
    <p>Fill out the form below and we will get back to you.</p>
    <form action="#" method="POST">
      <div className="form-group">
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Enter your name"
          required=""
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          required=""
        />
      </div>
      <div className="form-group">
        <label htmlFor="phone">Phone Number</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder="Enter your phone number"
        />
      </div>
      <div className="form-group">
        <label htmlFor="subject">Subject</label>
        <input
          type="text"
          id="subject"
          name="subject"
          placeholder="Enter subject"
          required=""
        />
      </div>
      <div className="form-group">
        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          name="message"
          placeholder="Write your message..."
          required=""
          defaultValue={""}
        />
      </div>
      <button type="submit" className="submit-btn">
        Send Message
      </button>
    </form>
  </div>
</div>

    </>
    )
}

export default ContactUs