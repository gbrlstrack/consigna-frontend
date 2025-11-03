import axios from 'axios';

const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
  headers: { "Content-Type": "application/json" }
});

function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login"; 
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401 /*|| error.response.status === 403*/ ) {
      alert("Sua sessão expirou, faça login novamente.");
      logout(); 
    }
    return Promise.reject(error);
  }
);

export default api;
