// Simple species-based placeholder images for dev/demo
// Uses public placeholder services; replace with local assets in production

const SPECIES_TO_URL = {
  dog: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=300&auto=format&fit=crop",
  cat: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=300&auto=format&fit=crop",
  bird: "https://images.unsplash.com/photo-1501706362039-c06b2d715385?q=80&w=300&auto=format&fit=crop",
  reptile: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=300&auto=format&fit=crop"
};

export function getPlaceholderImageForSpecies(species) {
  if (!species || typeof species !== "string") return SPECIES_TO_URL.dog;
  const key = species.trim().toLowerCase();
  return SPECIES_TO_URL[key] || SPECIES_TO_URL.dog;
}


