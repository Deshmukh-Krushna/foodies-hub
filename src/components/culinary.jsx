import img10 from "../assets/gallery/img_10.jpg";
import "./culinary.css";
import { useNavigate } from "react-router-dom";

export default function Culinary() {
  const navigate = useNavigate();

  return (
    <div className="culinary container">
      <div className="img">
        <img src={img10} alt="" />
      </div>

      <div className="element">
        <h1 className="culinaryh1">Improve Your Culinary Skills</h1>

        <p className="culinaryp">Learn new recipes</p>
        <p className="culinaryp">Experiment with food</p>
        <p className="culinaryp">Write your own recipes</p>
        <p className="culinaryp">Know nutrition facts</p>
        <p className="culinaryp">Get cooking tips</p>
        <p className="culinaryp">Get ranked</p>

        <button
          type="button"
          className="btn"
          onClick={() => navigate("./signup")}
        >
          SIGNUP NOW
        </button>
      </div>
    </div>
  );
}