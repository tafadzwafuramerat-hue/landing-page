
import { FaMapMarkerAlt, FaMedal, FaGlobeAfrica } from "react-icons/fa";

function WhyUs() {
  return (
    <section className="why-us">
      <h2>Why Choose Us?</h2>

      <div className="why-us-container">
        <div className="why-card">
          <div className="icon">
            <FaMapMarkerAlt />
          </div>
          <h3>Born and Bred Zimbabwean Guides</h3>
          <p>
            Our passionate local guides share authentic stories,
            traditions, and hidden gems across Zimbabwe.
          </p>
        </div>

        <div className="why-card">
          <div className="icon">
            <FaMedal />
          </div>
          <h3>Luxury Safari Lodges</h3>
          <p>
            Stay in world-class lodges and camps with exceptional
            service in Zimbabwe's most stunning locations.
          </p>
        </div>

        <div className="why-card">
          <div className="icon">
            <FaGlobeAfrica />
          </div>
          <h3>Supporting Local Communities</h3>
          <p>
            We partner with local communities, ensuring tourism
            benefits Zimbabweans and preserves our heritage.
          </p>
          <button className="about-btn"> ∧ Go Back</button>
        </div>
      </div>
    </section>
  );
}

export default WhyUs;