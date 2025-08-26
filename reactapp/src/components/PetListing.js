import React, { useState, useEffect, useMemo } from "react";
import { getPets } from "../utils/api";
import { SPECIES, AGE_RANGES } from "../utils/constants";
import { getSpecificPetImage, handleImageError } from "../utils/imageUtils";
import { isFavourite, toggleFavourite } from "../utils/favourites";
import { Link } from "react-router-dom";
import "./PetListing.css";

export default function PetListing() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    species: "",
    age: "",
    name: "",
    status: "",
    page: 1
  });
  const [totalPages, setTotalPages] = useState(1);
  const [favMap, setFavMap] = useState({});

  useEffect(() => {
    setLoading(true);
    setError("");
    getPets(filters)
      .then(res => {
        const data = Array.isArray(res) ? res : (res?.data?.pets || res?.data || []);
        setPets(data);
        setTotalPages(res?.data?.totalPages || 1);
        const map = {};
        (data || []).forEach(p => { map[p.id] = isFavourite(p.id); });
        setFavMap(map);
      })
      .catch(() => {
        setError("Failed to load pets");
        setPets([]);
      })
      .finally(() => setLoading(false));
  }, [filters]);

  const filteredPets = useMemo(() => {
    let list = pets || [];
    if (filters.species) {
      list = list.filter(p => (p.species || "").toLowerCase() === filters.species.toLowerCase());
    }
    if (filters.name) {
      const q = filters.name.toLowerCase();
      list = list.filter(p => (p.name || "").toLowerCase().includes(q) || (p.breed || "").toLowerCase().includes(q));
    }
    if (filters.status) {
      list = list.filter(p => (p.adoptionStatus || p.status || "").toLowerCase() === filters.status.toLowerCase());
    }
    return list;
  }, [pets, filters]);

  const onToggleFav = (pet, e) => {
    e.preventDefault();
    const updated = toggleFavourite(pet);
    setFavMap(prev => ({ ...prev, [pet.id]: isFavourite(pet.id) }));
  };

  return (
    <div className="pet-listing-container">
      <h2 className="pet-listing-header">Available Pets</h2>
      {error && <div className="inline-error" role="alert">{error}</div>}
      {loading && !pets.length && (
        <div className="inline-info">Loading pets...</div>
      )}
      <form className="filter-bar" onSubmit={e => e.preventDefault()}>
        <input
          placeholder="Search by name or breed"
          value={filters.name}
          onChange={e => setFilters({ ...filters, name: e.target.value })}
        />
        <select data-testid="species-filter" onChange={e => setFilters({ ...filters, species: e.target.value })}>
          <option value="">All Species</option>
          {SPECIES.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select onChange={e => setFilters({ ...filters, age: e.target.value })}>
          <option value="">All Ages</option>
          {AGE_RANGES.map(a => (
            <option key={a.value} value={a.value}>{a.label}</option>
          ))}
        </select>
        <select data-testid="status-filter" value={filters.status} onChange={e => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All Statuses</option>
          <option value="Available">Available</option>
          <option value="Adopted">Adopted</option>
          <option value="Pending">Pending</option>
        </select>
      </form>
      <div className="pet-grid">
        {filteredPets.map(pet => (
          <div key={pet.id} className="pet-card">
            <button
              aria-label={favMap[pet.id] ? 'Remove from favourites' : 'Add to favourites'}
              className={`fav-btn ${favMap[pet.id] ? 'active' : ''}`}
              onClick={(e) => onToggleFav(pet, e)}
              title={favMap[pet.id] ? 'Remove from favourites' : 'Add to favourites'}
            >
              {favMap[pet.id] ? '♥' : '♡'}
            </button>
            <span className="pet-species-chip">{pet.species}</span>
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
        {!loading && !error && filteredPets.length === 0 && (
          <div className="inline-info">No pets found</div>
        )}
      </div>
      <div className="pagination">
        {[...Array(totalPages).keys()].map(num => (
          <button
            key={num + 1}
            className={filters.page === num + 1 ? "active" : ""}
            onClick={() => setFilters(f => ({ ...f, page: num + 1 }))}
          >
            {num + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
