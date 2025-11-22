import axios from "axios";
import { BASE_API } from "../config/apiConfig";

const API_URL = `${BASE_API}/veterinarios`;

export const getVets = async () => {
  try {
    console.log("[getVets] Tentando acessar:", API_URL);
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("[getVets] Falha na chamada da API:", error.message || error);
    throw error;
  }
};
