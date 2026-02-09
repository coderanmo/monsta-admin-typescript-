import axios from "axios";

let adminBaseUrl = import.meta.env.VITE_BASEURLWEB as string;

const api = axios.create({
    baseURL: adminBaseUrl, // your backend URL
});

export default api;