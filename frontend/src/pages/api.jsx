import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api', // Make sure this matches your Express server port exactly
});

API.interceptors.request.use((config) => {
const token = localStorage.getItem('token'); // ✅ CORRECT
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default API;