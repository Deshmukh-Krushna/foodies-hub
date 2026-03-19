

import './recipecard.css'

export default function RecipeCard({ recipe, onAuthorClick }) {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt="" />

      <div className="recipe-content">
        <h3>{recipe.title}</h3>

        <div className="author" onClick={onAuthorClick}>
          <img src={recipe.authorImg} alt="" />
          <span>{recipe.author}</span>
        </div>
      </div>
    </div>
  );
}