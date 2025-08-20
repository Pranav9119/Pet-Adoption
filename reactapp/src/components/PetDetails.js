import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getPetById } from "../utils/api";
import { getPlaceholderImageForSpecies } from "../utils/placeholders";
import "./PetDetails.css";

export default function PetDetails() {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [error, setError] = useState("");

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
      })
      .catch(() => setError("Could not fetch pet details"));
  }, [id]);

  if (!pet) return <div className="pet-details-container">{error ? <div className="inline-error" role="alert">{error}</div> : "Loading..."}</div>;

  return (
    <div className="pet-details-container">
      <h2 className="pet-details-header">{pet.name}</h2>
      <span className="species-chip">{pet.species}</span>
      <div className="image-gallery">
        {(pet.images && pet.images.length ? pet.images : [pet.imageUrl || pet.thumbnailUrl || getPlaceholderImageForSpecies(pet.species)])
          .map((url, i) => (
            <img key={i} src={url} alt={pet.name} />
          ))}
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
