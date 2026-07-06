import victoria from "../assets/victoria-falls.png";
import safari from "../assets/Safari adventures.png";
import cultural from "../assets/Cultural-heritage.png";

function  Explore() {
    return (
        <section className="explore">
        <h1 className="explore-zim">Explore Zimbabwe</h1>
        <div className="explore-container">
            <div className="card">
                <img src={victoria} alt="victoria-falls" />
                <h3>Victoria Falls</h3>
                <p>Experience the mighty Mosi-oa-<br/>Tunya, the Smoke that Thunders -<br/> one of the world's greatest<br/>waterfalls.</p>
                <a href="#">Explore Victoria Falls → </a>
            </div>
            <div className="card">
                <img src={safari} alt="Safari adventures" />
                <h3>Safari Adventure</h3>
                <p>Encounter the Big Five in Hwange,<br/> Mana Pools, and Matobo Hills<br/> National Parks.</p>
                <a href="#">Explore Beach Tours → </a>
            </div>
            <div className="card">
                <img src={cultural} alt="Cultural-heritage" />
                <h3>Cultural Heritage</h3>
                <p>Explore Great Zimbabwe ruins,<br/> ancient rock art, and vibrant<br/> local traditions.</p>
            <a href="#">Explore Beach Tours → </a>
            </div>
             <button className="explore-btn"> ∧ Go Back</button>
        </div>
        </section>
    )
}

export default Explore ;




