// src/axios.js
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api", // Ganti dengan URL API kamu jika deploy ke server
});

export default api;
