import { FaStar } from "react-icons/fa";

function Testimonials() {
    return (
        <section className="testimonials">
            <h2 className="testimonial-title">What Our Travelers Say</h2>
            <div className="testimonials-container">
                <div className="testimonial-card">
                    <div className="stars">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                    </div>
                    <p className="reviews">
                        "Seeing Victoria Falls up close was breathtaking!<br />
                        Our guide Tendai shared <br /> amaizing stories about local Tonga <br />
                        culture. As a Zimbabwean, I discovered so<br />y
                        much about my own country!"
                    </p>
                    <h4>~Rumbidzai Chido</h4>
                </div>
                <div className="testimonial-card">
                    <div className="stars">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                    </div>
                    <p className="reviews">
                        "The safari in Hwange was incredible! We<br />
                        saw elephants, lions, and rhinos. The<br />
                        lodge was luxurious and our guide's<br />
                        knowledge of wildlife was exceptional.<br />
                        Zimbabwe is absolutely stunning!"
                    </p>
                    <h4>~Kudakwashe Mutwetwa</h4>
                </div>

                <div className="testimonial-card">
                    <div className="stars">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                    </div>
                    <p className="reviews">
                        "Visiting Great Zimbabwe was a dream<br />
                        come true. Learning about our ancient<br />
                        ancestors from our guide made me so<br />
                        proud to be Zimbabwean. Highly<br />
                        recommend to both locals and visitors!"
                    </p>
                    <h4>~Sam Johns</h4>

                </div>
                 <button className="test-btn"> ∧ Go Back</button>
            </div>
        </section>
    )
}

export default Testimonials;