// src/utils/api.js
export async function getPets() {
  const res = await fetch("/api/pets");
  if (!res.ok) throw new Error("Failed to load pets");
  return res.json();
}

export async function getPetById(id) {
  const res = await fetch(`/api/pets/${id}`);
  if (!res.ok) throw new Error("Could not fetch pet details");
  return res.json();
}
