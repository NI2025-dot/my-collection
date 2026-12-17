import { Link, useParams } from "react-router-dom";
import { items } from "../data/items";

function ItemDetail() {
  const { id } = useParams();
  const item = items.find((food) => food.id === Number(id));

  if (!item) {
    return (
      <section className="not-found detail-not-found">
        <p className="eyebrow">Food not found</p>
        <h1>Sorry, this item does not exist.</h1>
        <p>Please choose a food from the collection.</p>
        <Link to="/items" className="primary-button">Back to foods</Link>
      </section>
    );
  }

  return (
    <section className="detail-card">
      <div className="detail-emoji" aria-hidden="true">
        {item.name === "Biryani" ? "🍛" :
          item.name === "Pizza" ? "🍕" :
          item.name === "Burger" ? "🍔" :
          item.name === "Fuchka" ? "🥙" :
          item.name === "Chicken Roast" ? "🍗" :
          item.name === "Ice Cream" ? "🍨" :
          item.name === "Shawarma" ? "🌯" : "🍝"}
      </div>
      <div className="detail-content">
        <p className="eyebrow">{item.category}</p>
        <h1>{item.name}</h1>
        <p className="detail-description">{item.description}</p>
        <dl className="food-facts">
          <div><dt>Category</dt><dd>{item.category}</dd></div>
          <div><dt>Origin</dt><dd>{item.origin}</dd></div>
          <div><dt>Why I like it</dt><dd>{item.favouriteReason}</dd></div>
          <div><dt>Collection ID</dt><dd>{item.id}</dd></div>
        </dl>
        <Link to="/items" className="primary-button">← Back to food list</Link>
      </div>
    </section>
  );
}

export default ItemDetail;