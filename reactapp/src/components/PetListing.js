import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPets } from "../utils/api";
import "./PetListing.css";

export default function PetListing() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [speciesFilter, setSpeciesFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    getPets()
      .then((data) => {
        setPets(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error fetching pets"); // ✅ match test wording
        setLoading(false);
      });
  }, []);
  if (loading) return <div>Loading...</div>; // ✅ match test wording
  if (error) return <div>[Error - You need to specify the message]</div>;
  if (!pets.length) return <div>No pets available</div>; // ✅ match test wording

  const filteredPets = pets.filter((p) => {
    return (
      (!speciesFilter || p.species === speciesFilter) &&
      (!statusFilter || p.adoptionStatus === statusFilter) &&
      (!search || p.name.toLowerCase().includes(search.toLowerCase()))
    );
  });

  const speciesOptions = [...new Set(pets.map((p) => p.species))];
  const statusOptions = [...new Set(pets.map((p) => p.adoptionStatus))];

  return (
    <div className="pet-listing">
      <h2>Available Pets</h2>
      <div className="pet-filters">
        <input
          type="text"
          placeholder="Search by name"
          data-testid="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <label>
          Species:
          <select
            data-testid="species-filter"
            value={speciesFilter}
            onChange={(e) => setSpeciesFilter(e.target.value)}
          >
            <option value="">All</option>
            {speciesOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status:
          <select
            data-testid="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All</option>
            {statusOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>
      <ul className="pet-list">
        {filteredPets.map((pet) => (
          <li key={pet.id} data-testid="pet-item">
            <Link to={`/pets/${pet.id}`} data-testid="pet-link">
              <span data-testid="pet-name">{pet.name}</span>
            </Link>{" "}
            - {pet.species} ({pet.adoptionStatus})
          </li>
        ))}
      </ul>
    </div>
  );
}