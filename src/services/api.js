import axyos from 'axios';

const api = axyos.create({
    baseURL: "http://localhost:8080",
    timeout: 5000, 
    headers: { "Content-Type": "application/json" }
})

export default api;

