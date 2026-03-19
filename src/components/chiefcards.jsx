
import './chiefcards.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faTwitter } from "@fortawesome/free-brands-svg-icons";

export default function Cards({card}){
    return(
        <div className="cards">
            <div className="chief">
                <div className="chief-img">
                    <img src={card.img} alt="Chef"/>
                </div>
                <div className="chief-details">
                    <p className="chief-card-name"> <span className='bold'>{card.name}</span></p>
                    <p className="chief-recipe-count">Recipes: <span className='bold'>{card.recipies}</span></p>
                    <p className="chief-cuisine">Cusine: <span className='bold'>{card.cuisine}</span></p>
                    <p className="chief-icons">
                        <FontAwesomeIcon icon={faFacebook}/>
                        <FontAwesomeIcon icon={faInstagram}/>
                        <FontAwesomeIcon icon={faTwitter}/>
                    </p>
                </div>

            </div>
        </div>
    )
}