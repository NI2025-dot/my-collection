import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <article className="food-card">
      <div className="food-emoji" aria-hidden="true">
        {item.name === "Biryani" ? "🍛" :
          item.name === "Pizza" ? "🍕" :
          item.name === "Burger" ? "🍔" :
          item.name === "Fuchka" ? "🥙" :
          item.name === "Chicken Roast" ? "🍗" :
          item.name === "Ice Cream" ? "🍨" :
          item.name === "Shawarma" ? "🌯" : "🍝"}
      </div>
      <div className="food-card-content">
        <p className="category-label">{item.category}</p>
        <h2>{item.name}</h2>
        <p>{item.favouriteReason}</p>
        <Link className="details-link" to={`/items/${item.id}`}>
          View details <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default ItemCard;