import { useParams, Link, useNavigate } from "react-router-dom";
import { items } from "../data/items";

function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div>
        <h1>Place not found</h1>
        <p>There is no place with id "{id}".</p>
        <Link to="/items">Back to list</Link>
      </div>
    );
  }

  return (
    <div className="detail">
      <h1>{item.name}</h1>
      <p>Category: {item.category}</p>
      <p>Area: {item.area}</p>
      <p>Rating: {item.rating}</p>
      <button onClick={() => navigate("/items")}>Back to list</button>
    </div>
  );
}

export default ItemDetail;
