
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2 className="contact-title">Get In Touch</h2>
      <p className="contact-subtitle">
        Feel free to reach out for collaborations or just a friendly hello 👋
      </p>

      <div className="contact-cards">

        <a href="mailto:grsharma116@gmail.com" className="contact-card">
          <FaEnvelope className="icon" />
          <h3>Email</h3>
          <p>grsharma116@gmail.com</p>
        </a>

        <a href="https://www.linkedin.com/in/gayatri-sharma-1aa336339/" target="_blank" rel="noreferrer" className="contact-card">
          <FaLinkedin className="icon" />
          <h3>LinkedIn</h3>
          <p>Connect with me</p>
        </a>

        <a href="https://github.com/GayatriSharma2005" target="_blank" rel="noreferrer" className="contact-card">
          <FaGithub className="icon" />
          <h3>GitHub</h3>
          <p>View my projects</p>
        </a>

      </div>
    </section>
  );
};

export default Contact;
