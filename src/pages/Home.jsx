import { Link } from "react-router-dom";
import { items } from "../data/items";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">A little collection of deliciousness</p>
        <h1>My Favourite <span>Foods</span></h1>
        <p className="hero-description">
          Welcome to my food collection! Here I have gathered some foods that
          I enjoy because of their taste, flavour and variety.
        </p>
        <div className="hero-actions">
          <Link to="/items" className="primary-button">Explore foods</Link>
          <Link to="/about" className="secondary-button">About this project</Link>
        </div>
        <div className="count-panel">
          <strong>{items.length}</strong>
          <span>favourite foods in my collection</span>
        </div>
      </div>
      <div className="hero-art" aria-label="Illustration of a meal" role="img">
        <div className="plate">🍽️</div>
        <span className="floating-food food-one">🍕</span>
        <span className="floating-food food-two">🍔</span>
        <span className="floating-food food-three">🍜</span>
      </div>
    </section>
  );
}

export default Home;