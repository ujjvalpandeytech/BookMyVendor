
import api from "../../services/axios";

const authService = {
  register: async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data.data;
  },

  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data.data;
  },

  me: async () => {
    const response = await api.get("/auth/me");
    return response.data.data;
  },

  refresh: async () => {
    const response = await api.post("/auth/refresh");
    return response.data.data;
  },

  logout: async () => {
    const response = await api.post("/auth/logout");
    return response.data;
  },
};

export default authService;