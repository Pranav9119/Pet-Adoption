import React, { useState, useEffect } from "react";

// Placeholder; replace with real API/favorite logic as backend grows!
export default function Favourites() {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    // Fetch user's favourites from API here if you have backend support.
    setFavs([]); // Placeholder data
  }, []);

  return (
    <div className="favourites-container">
      <h2>Your Favourites</h2>
      {favs.length === 0
        ? <div>No favourites yet.</div>
        : (
          <ul>
            {favs.map(pet => (
              <li key={pet.id}>{pet.name} ({pet.species})</li>
            ))}
          </ul>
        )}
    </div>
  );
}
