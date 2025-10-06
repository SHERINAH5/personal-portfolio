import React from "react";
import "../styles/Contact.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Footer from "../components/Footer";

const Contacts = () => {
  return (
    <>
      <div className="contact-container">
        {/* Intro */}
        <header className="contact-header">
          <h1>Get in Touch</h1>
          <p>
            Have a question, opportunity, or just want to say hi? Feel free to
            reach out!
          </p>
        </header>

        {/* Contact Section */}
        <section className="contact-section">
          {/* Contact Form */}
          <div className="contact-form">
            <h2>Send a Message</h2>
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="email" name="email" placeholder="Your Email" required />
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                required
              ></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="contact-info">
            <h2>Contact Details</h2>
            <p>
              <strong>WhatsApp:</strong>{" "}
              <a
                href="https://wa.me/256770381164"
                target="_blank"
                rel="noreferrer"
              >
                +256 770 381164
              </a>
            </p>

            <div className="social-icons">
              <a
                href="https://www.facebook.com/ArindaSherinah"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/arinda-sherinah"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href="https://twitter.com/Arinda_Sherry"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" title="Snapchat: Sherry">
                <i className="fab fa-snapchat-ghost"></i>
              </a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Contacts;
