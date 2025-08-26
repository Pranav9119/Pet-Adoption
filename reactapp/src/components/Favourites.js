import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFavourites, toggleFavourite } from "../utils/favourites";
import { handleImageError, getSpecificPetImage } from "../utils/imageUtils";

export default function Favourites() {
  const [favs, setFavs] = useState([]);

  const refresh = () => setFavs(getFavourites());

  useEffect(() => {
    refresh();
  }, []);

  const remove = (petId) => {
    const target = favs.find(p => p.id === petId);
    if (target) {
      toggleFavourite(target);
      refresh();
    }
  };

  return (
    <div className="pet-listing-container">
      <h2 className="pet-listing-header">Your Favourites</h2>
      {(!favs || favs.length === 0) && (
        <div className="inline-info">No favourites yet. Browse pets and tap the heart to add.</div>
      )}
      <div className="pet-grid">
        {(favs || []).map(pet => (
          <div className="pet-card" key={pet.id}>
            <button className="fav-btn active" onClick={() => remove(pet.id)} aria-label="Remove from favourites">♥</button>
            <Link to={`/pets/${pet.id}`}>
              <img
                src={getSpecificPetImage(pet.name, pet.species) || pet.imageUrl}
                alt={pet.name}
                onError={(e) => handleImageError(e, pet.species, pet.name)}
              />
              <h3>{pet.name}</h3>
              <div className="pet-species">{pet.species}</div>
              <span className={`status-badge ${pet.adoptionStatus || pet.status}`}>{pet.adoptionStatus || pet.status}</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
