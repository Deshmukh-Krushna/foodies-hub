import Cards from './chiefcards'
import './chiefs.css'
import img1 from "../assets/chiefs/img_1.jpg";
import img2 from "../assets/chiefs/img_2.jpg";
import img3 from "../assets/chiefs/img_3.jpg";
import img4 from "../assets/chiefs/img_4.jpg";
import img5 from "../assets/chiefs/img_5.jpg";
import img6 from "../assets/chiefs/img_6.jpg";

export default function Chiefs(){
            const cards= [
            {
            img: img1,   
            name: "Naruto Uzumaki",
            recipies: 12,
            cuisine: "Maxicin"
            },
            {
                img: img2,
                name:"Vaibhav Gurhale",
                recipies: 10,
                cuisine:"Itallian"
            },
            {
                img: img3,
                name:"Itachi Uchia",
                recipies: 11,
                cuisine:"French"
            },
            {
                img: img4,
                name:"Hinata Uzumaki",
                recipies: 19,
                cuisine:"Indian"
            },
            {
                img: img5,
                name:"Ben Ten",
                recipies: 23,
                cuisine:"American"
            },
            {
                img: img6,
                name:"Robert Kewosaki",
                recipies: 14,
                cuisine:"Chinese"
            }


            
        ];
    return(


        <div className="chiefs container">
            
            <h1 className='chief-title'>Our Top Chiefs</h1> 
            {cards.map((card, index) => (
                <Cards key={index} card={card}/>
            ))}
        </div>
    )
}