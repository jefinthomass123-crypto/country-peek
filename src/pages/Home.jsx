import { useState } from "react";

function Home() {
  const [search, setSearch] = useState("");

  return (
    <div>
      <h1>Home Page</h1>

      <input
        type="text"
        placeholder="Search country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Searching for: {search}</p>
    </div>
  );
}

export default Home;