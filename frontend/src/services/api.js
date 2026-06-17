import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api/atm";

export const signup = (data) => axios.post(`${API}/signup`, data);
export const login = (accountNumber, pin) => axios.post(`${API}/login`, { accountNumber, pin });
export const getBalance = async (accountNumber) => axios.get(`${API}/balance/${accountNumber}`);
export const deposit = async (accountNumber, amount) => axios.put(`${API}/deposit`, { accountNumber, amount });
export const withdraw = async (accountNumber, amount) => axios.put(`${API}/withdraw`, { accountNumber, amount });