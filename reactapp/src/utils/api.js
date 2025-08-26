import axios from "axios";
import { API_BASE_URL } from "./constants";

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`, config.data);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for logging
apiClient.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

// Named exports aligned with tests
export const getPets = (params) => apiClient.get(`/pets`, { params });
export const getPetById = (id) => apiClient.get(`/pets/${id}`);

// Backwards-compatible aliases (in case other files use old names)
export const fetchPets = getPets;
export const fetchPetById = getPetById;

export const submitAdoptionRequest = (payload) => {
  console.log('Submitting adoption request:', payload);
  return apiClient.post(`/adoption-requests`, payload);
};

export const register = (data) => apiClient.post(`/auth/register`, data);
export const login = (data) => apiClient.post(`/auth/login`, data);
