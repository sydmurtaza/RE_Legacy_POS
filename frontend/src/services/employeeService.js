import api from './api';

export const employeeService = {
  getAllEmployees: async () => {
    const response = await api.get('/employees');
    return response.data;
  },
  
  getEmployee: async (id) => {
    const response = await api.get(`/employees/${id}`);
    return response.data;
  }
};

