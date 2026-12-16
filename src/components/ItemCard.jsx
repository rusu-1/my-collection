import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p>{item.category} · {item.area}</p>
      <p>Rating: {item.rating}</p>
      <Link to={`/items/${item.id}`}>View details</Link>
    </div>
  );
}

export default ItemCard;
