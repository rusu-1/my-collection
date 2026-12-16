import { useState } from "react";
import { items } from "../data/items";
import ItemCard from "../components/ItemCard";

function Items() {
  const [search, setSearch] = useState("");

  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Places</h1>
      <input
        type="text"
        placeholder="Search places..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Showing {filtered.length} of {items.length}</p>

      {filtered.length === 0 ? (
        <p>No places match "{search}".</p>
      ) : (
        <div className="grid">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Items;
