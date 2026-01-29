import api from './api';

export const saleService = {
  createSale: async (saleData) => {
    const response = await api.post('/sales', saleData);
    return response.data;
  },
  
  getSale: async (id) => {
    const response = await api.get(`/sales/${id}`);
    return response.data;
  },
  
  getAllSales: async () => {
    const response = await api.get('/sales');
    return response.data;
  }
};

