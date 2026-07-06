
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <p>Follow Us For Exclusive Updates</p>
          <div className="social-icons">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaWhatsapp/></a>
            <a href="#"><FaXTwitter /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          &copy; 2026 Vivid Horizons. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;