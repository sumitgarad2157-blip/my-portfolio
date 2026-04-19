import "../styles/contact.css";

function Contact() {
  return (
    <section id="contact" className="hidden">
      <h1>Contact Me</h1>

      <div className="contact-container">

        {/* WhatsApp */}
        <a
          href="https://wa.me/917028920295"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          📱 Chat on WhatsApp
        </a>

        {/* Email */}
        <a
          href="sumitgarad2157@gmail.com"
          className="contact-card"
        >
          📧 Send Email
        </a>

      </div>
    </section>
  );
}

export default Contact;