import { MdEmail } from "react-icons/md";


function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-content">
        <div className="newsletter-icon">
          <MdEmail />
        </div>
        <h2>Subscribe to Our Newsletter</h2>

        <p>
         Get exclusive travel deals and destination inspiration delivered to your inbox
        </p>

        <form className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />

          <button type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;