import api from './api';

export const itemService = {
  getAllItems: async () => {
    const response = await api.get('/items');
    return response.data;
  },
  
  getAvailableItems: async () => {
    const response = await api.get('/items/available');
    return response.data;
  },
  
  getItem: async (id) => {
    const response = await api.get(`/items/${id}`);
    return response.data;
  }
};

