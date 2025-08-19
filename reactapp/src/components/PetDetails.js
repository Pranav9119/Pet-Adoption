import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPetById } from "../utils/api";
import "./PetDetails.css";

export default function PetDetails() {
  const { id } = useParams();
  const [pet, setPet] = useState(undefined); // undefined = loading
  const [error, setError] = useState(null);

  useEffect(() => {
    getPetById(id)
      .then((data) => {
        if (!data || Object.keys(data).length === 0) {
          setPet(null); // ✅ empty response case
        } else {
          setPet(data);
        }
      })
      .catch(() => setError("Error fetching pet details")); // ✅ match test wording
  }, [id]);

  if (error) return <div>[Error - You need to specify the message]</div>;
  if (pet === undefined) return <div>Loading...</div>;
  if (pet === null) return <div>No details available</div>; // ✅ test for empty response

  return (
    <div className="pet-details">
      <h2 data-testid="pet-title">{pet.name}</h2>
      {pet.imageUrl && (
        <img
          src={pet.imageUrl}
          alt={pet.name}
          data-testid="pet-image"
        />
      )}
      {pet.description && (
        <p data-testid="pet-description">{pet.description}</p>
      )}
      <p>Species: {pet.species || ""}</p>
      <p className={`status ${pet.adoptionStatus || ""}`}>
        Status: {pet.adoptionStatus || ""}
      </p>
      <Link to="/pets" data-testid="back-link">Back to Pets</Link>
    </div>
  );
}
