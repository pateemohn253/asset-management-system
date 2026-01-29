import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Asset API calls
export const assetService = {
  // Get all assets
  getAllAssets: async () => {
    const response = await api.get('/assets');
    return response.data;
  },

  // Get asset by ID
  getAssetById: async (id) => {
    const response = await api.get(`/assets/${id}`);
    return response.data;
  },

  // Create new asset
  createAsset: async (assetData) => {
    const response = await api.post('/assets', assetData);
    return response.data;
  },

  // Update asset
  updateAsset: async (id, assetData) => {
    const response = await api.put(`/assets/${id}`, assetData);
    return response.data;
  },

  // Delete asset
  deleteAsset: async (id) => {
    const response = await api.delete(`/assets/${id}`);
    return response.data;
  },

  // Search assets
  searchAssets: async (query) => {
    const response = await api.get(`/assets/search?q=${encodeURIComponent(query)}`);
    return response.data;
  },

  // Get summary statistics
  getSummary: async () => {
    const response = await api.get('/assets/summary');
    return response.data;
  },

  // Auto-categorize asset using AI
  autoCategorize: async (assetName) => {
    const response = await api.post('/assets/auto-categorize', { assetName });
    return response.data;
  },
};

export default api;
