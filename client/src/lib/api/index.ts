import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:5000/api/electric-cars",
});

export default apiClient;
