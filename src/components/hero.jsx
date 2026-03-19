import "./hero.css";
import img1 from "../assets/gallery/img_1.jpg";
import img2 from "../assets/gallery/img_2.jpg";
import img3 from "../assets/gallery/img_3.jpg";
import img4 from "../assets/gallery/img_4.jpg";
import img5 from "../assets/gallery/img_5.jpg";
import img6 from "../assets/gallery/img_6.jpg";
import img7 from "../assets/gallery/img_7.jpg";
import img8 from "../assets/gallery/img_8.jpg";
import img9 from "../assets/gallery/img_9.jpg";

export default function HeroSection() {
  return (
    <div className="HeroSection container">
      <div className="left-section">
        <h1>what are we about</h1>
        <p>
          FoodiesHub is a place where you can please your soul and tummy with
          delicious food recepies of all cuisine and our service is absolutely
          free. So start exploring know.
        </p>
        <button className="explore" type="submit">
          Explore Now
        </button>
      </div>

      <div className="right-section">
        <img src={img1} alt="" />
        <img src={img2} alt="" />
        <img src={img3} alt="" />
        <img src={img4} alt="" />
        <img src={img5} alt="" />
        <img src={img6} alt="" />
        <img src={img7} alt="" />
        <img src={img8} alt="" />
        <img src={img9} alt="" />
      </div>

      


    </div>
    
  );
}
