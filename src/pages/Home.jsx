import { items } from "../data/items";

function Home() {
  return (
    <div>
      <h1>Welcome to My Chittagong Places</h1>
      <p>A small collection of places I like in Chittagong.</p>
      <p>I have {items.length} places in my collection.</p>
    </div>
  );
}

export default Home;
