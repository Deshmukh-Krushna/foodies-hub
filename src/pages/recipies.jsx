import { useState } from "react";
import "./recipes.css";

// gallery images
import g1 from "../assets/gallery/img_1.jpg";
import g2 from "../assets/gallery/img_2.jpg";
import g3 from "../assets/gallery/img_3.jpg";
import g4 from "../assets/gallery/img_4.jpg";
import g5 from "../assets/gallery/img_5.jpg";
import g6 from "../assets/gallery/img_6.jpg";

// author images
import c1 from "../assets/chiefs/img_1.jpg";
import c2 from "../assets/chiefs/img_2.jpg";
import c3 from "../assets/chiefs/img_3.jpg";
import c4 from "../assets/chiefs/img_4.jpg";

export default function Recipes() {

  const allRecipes = [
    { title: "Chicken Pizza", image: g1, author: "John", authorImg: c1, time: "30 min", details: "Loaded cheesy pizza." },
    { title: "Burger", image: g2, author: "Alex", authorImg: c2, time: "20 min", details: "Juicy grilled burger." },
    { title: "Biryani", image: g3, author: "Ali", authorImg: c3, time: "45 min", details: "Spicy biryani." },
    { title: "Sushi", image: g4, author: "Ken", authorImg: c4, time: "25 min", details: "Fresh sushi." },
    { title: "Pasta", image: g5, author: "Mario", authorImg: c1, time: "25 min", details: "Creamy pasta." },
    { title: "Sandwich", image: g6, author: "Sam", authorImg: c2, time: "10 min", details: "Quick sandwich." },
    { title: "Fried Rice", image: g1, author: "Lee", authorImg: c3, time: "20 min", details: "Fried rice." },
    { title: "Noodles", image: g2, author: "Chan", authorImg: c4, time: "15 min", details: "Spicy noodles." },
    { title: "Paneer Tikka", image: g3, author: "Raj", authorImg: c1, time: "35 min", details: "Paneer tikka." },
    { title: "Tacos", image: g4, author: "Carlos", authorImg: c2, time: "20 min", details: "Mexican tacos." },
    { title: "Salad", image: g5, author: "Anna", authorImg: c3, time: "10 min", details: "Healthy salad." },
    { title: "Ice Cream", image: g6, author: "Lisa", authorImg: c4, time: "5 min", details: "Sweet dessert." },
    { title: "Soup", image: g1, author: "Tom", authorImg: c1, time: "30 min", details: "Warm soup." },
    { title: "Steak", image: g2, author: "Chris", authorImg: c2, time: "40 min", details: "Grilled steak." },
    { title: "Fries", image: g3, author: "Ben", authorImg: c3, time: "15 min", details: "Crispy fries." },
    { title: "Hot Dog", image: g4, author: "Max", authorImg: c4, time: "10 min", details: "Street hotdog." },
    { title: "Dosa", image: g5, author: "Ravi", authorImg: c1, time: "20 min", details: "South Indian dosa." },
    { title: "Idli", image: g6, author: "Suresh", authorImg: c2, time: "15 min", details: "Soft idli." },
    { title: "Cake", image: g1, author: "Nina", authorImg: c3, time: "50 min", details: "Chocolate cake." },
    { title: "Donut", image: g2, author: "Jack", authorImg: c4, time: "20 min", details: "Sweet donut." }
  ];

  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const filtered = allRecipes.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="recipes-page">

      {/* SEARCH FIXED */}
      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />
      </div>

      <h2 className="section-title">Popular Recipes</h2>

      <div className="recipes-container">
        {filtered.map((recipe, index) => (
          <div className="card-wrapper" key={index} onClick={() => setSelectedRecipe(recipe)}>
            <img src={recipe.image} alt="" className="recipe-img" />

            <div className="recipe-info">
              <h4>{recipe.title}</h4>
              <span>⏱ {recipe.time}</span>

              <div className="author-box">
                <img src={recipe.authorImg} alt="" className="author-img" />
                <span>{recipe.author}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedRecipe && (
        <div className="popup" onClick={() => setSelectedRecipe(null)}>
          <div className="popup-content recipe-popup" onClick={(e) => e.stopPropagation()}>
            <img src={selectedRecipe.image} alt="" className="popup-img" />
            <h2>{selectedRecipe.title}</h2>
            <p>{selectedRecipe.details}</p>

            <div className="author-box center">
              <img src={selectedRecipe.authorImg} alt="" className="author-img" />
              <span>{selectedRecipe.author}</span>
            </div>

            <button onClick={() => setSelectedRecipe(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

