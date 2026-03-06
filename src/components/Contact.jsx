function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>

      <div className="contact-container">

        <div className="contact-info">
          <a href="mailto:akilankdev@gmail.com" target="_blank">
            <i className="fa-solid fa-envelope"></i>
          </a>

          <a href="https://github.com/akilankdev" target="_blank">
            <i className="fa-brands fa-github"></i>
          </a>

          <a href="https://linkedin.com/in/akilan-k-54ba16343" target="_blank">
            <i className="fa-brands fa-linkedin"></i>
          </a>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <textarea rows="5" placeholder="Your Message" required></textarea>

          <button type="submit" className="contact-btn">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}

export default Contact;