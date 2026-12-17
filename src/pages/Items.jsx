import { useState } from "react";
import { items } from "../data/items";
import ItemCard from "../components/ItemCard";

function Items() {
  const [searchText, setSearchText] = useState("");

  const filteredItems = items.filter((item) => {
    const search = searchText.toLowerCase().trim();
    return (
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search) ||
      item.origin.toLowerCase().includes(search)
    );
  });

  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">Browse the collection</p>
        <h1>Favourite Foods</h1>
        <p>Search by food name, category or country of origin.</p>
      </div>

      <div className="search-area">
        <label htmlFor="food-search">Search foods</label>
        <input
          id="food-search"
          type="search"
          placeholder="Example: Biryani, dessert, Italy..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </div>

      <p className="result-count">
        Showing <strong>{filteredItems.length}</strong> of <strong>{items.length}</strong> foods
      </p>

      {filteredItems.length > 0 ? (
        <div className="food-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>🔎</span>
          <h2>Nothing found</h2>
          <p>Try another food name or category.</p>
          <button className="secondary-button" onClick={() => setSearchText("")}>
            Clear search
          </button>
        </div>
      )}
    </section>
  );
}

export default Items;