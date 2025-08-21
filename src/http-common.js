import axios from "axios";

export default axios.create({
  baseURL: "http://tu-api.com/api", // Reemplaza esto con la URL de tu API
  headers: {
    "Content-type": "application/json"
  }
});