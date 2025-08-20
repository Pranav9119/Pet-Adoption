import axios from "axios";
import { API_BASE_URL } from "./constants";

// Named exports aligned with tests
export const getPets = (params) => axios.get(`${API_BASE_URL}/pets`, { params });
export const getPetById = (id) => axios.get(`${API_BASE_URL}/pets/${id}`);

// Backwards-compatible aliases (in case other files use old names)
export const fetchPets = getPets;
export const fetchPetById = getPetById;

export const submitAdoptionRequest = (payload) =>
  axios.post(`${API_BASE_URL}/adoption-requests`, payload);

export const register = (data) => axios.post(`${API_BASE_URL}/auth/register`, data);

export const login = (data) => axios.post(`${API_BASE_URL}/auth/login`, data);
