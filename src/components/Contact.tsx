import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a
                href="mailto:saxenaaditya1510@gmail.com"
                data-cursor="disable"
              >
                saxenaaditya1510@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+918505825064" data-cursor="disable">
                +91-8505825064
              </a>
            </p>
            <h4>Location</h4>
            <p>Gurugram, India</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://www.linkedin.com/in/aditya-saxena1"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="mailto:saxenaaditya1510@gmail.com"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Built &amp; customized <br /> by <span>Aditya Saxena</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
            <p className="contact-credit">
              Layout inspiration by{" "}
              <a
                href="https://github.com/MoncyDev/Portfolio-Website"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                Moncy Yohannan
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
