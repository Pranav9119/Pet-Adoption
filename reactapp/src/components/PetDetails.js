import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getPetById } from "../utils/api";
import { getSpecificPetImage, handleImageError } from "../utils/imageUtils";
import { isFavourite, toggleFavourite } from "../utils/favourites";
import "./PetDetails.css";

export default function PetDetails() {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [error, setError] = useState("");
  const [fav, setFav] = useState(false);

  useEffect(() => {
    setError("");
    setPet(null);
    getPetById(id)
      .then(res => {
        const data = res && res.data !== undefined ? res.data : res;
        if (!data) {
          setError("Pet not found");
        }
        setPet(data);
        setFav(isFavourite((data || {}).id));
      })
      .catch(() => setError("Could not fetch pet details"));
  }, [id]);

  const onToggleFav = () => {
    if (!pet) return;
    toggleFavourite(pet);
    setFav(isFavourite(pet.id));
  };

  if (!pet) return <div className="pet-details-container">{error ? <div className="inline-error" role="alert">{error}</div> : "Loading..."}</div>;

  return (
    <div className="pet-details-container">
      <h2 className="pet-details-header">{pet.name}</h2>
      <span className="species-chip">{pet.species}</span>
      <button className={`fav-toggle ${fav ? 'active' : ''}`} onClick={onToggleFav} aria-label={fav ? 'Remove from favourites' : 'Add to favourites'}>
        {fav ? '♥ Remove from favourites' : '♡ Add to favourites'}
      </button>
      <div className="image-gallery">
        <img 
          src={getSpecificPetImage(pet.name, pet.species) || pet.imageUrl} 
          alt={pet.name}
          onError={(e) => handleImageError(e, pet.species, pet.name)}
        />
      </div>
      <div className="pet-info">
        <div><label>Species:</label> {pet.species}</div>
        <div><label>Breed:</label> {pet.breed}</div>
        <div><label>Age:</label> {pet.age}</div>
        <div><label>Description:</label> {pet.description}</div>
      </div>
      <div>
        Status:
        <span className={`status-label ${pet.adoptionStatus || pet.status}`}> {pet.adoptionStatus || pet.status} </span>
      </div>
      {(pet.adoptionStatus || pet.status) === 'Available' && (
        <button className="adoption-request-btn">Submit Adoption Request</button>
      )}
    </div>
  );
}
