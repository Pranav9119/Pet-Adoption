const STORAGE_KEY = 'favouritePets';

export function getFavourites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('Failed to parse favourites, resetting', e);
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

export function saveFavourites(favourites) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
}

export function isFavourite(petId) {
  const favs = getFavourites();
  return favs.some(p => String(p.id) === String(petId));
}

export function toggleFavourite(pet) {
  const favs = getFavourites();
  const exists = favs.findIndex(p => String(p.id) === String(pet.id));
  if (exists >= 0) {
    favs.splice(exists, 1);
  } else {
    // store a snapshot to render favourites page offline
    favs.unshift({
      id: pet.id,
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      imageUrl: pet.imageUrl || pet.thumbnailUrl || (pet.images && pet.images[0]) || null,
      adoptionStatus: pet.adoptionStatus || pet.status || 'Available'
    });
  }
  saveFavourites(favs);
  return favs;
}
