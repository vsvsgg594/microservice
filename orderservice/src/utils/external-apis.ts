import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const AUTH_URL = process.env.AUTH_SERVICE_URL!;
const PRODUCT_URL = process.env.PRODUCT_SERVICE_URL!;

export const validateTokenWithAuth = async (token: string) => {
  const res = await axios.post(`${AUTH_URL}/auth/validate-token`, { token });
  return res.data.data; // decoded user
};

// Get product detail from Product Service
export const getProduct = async (productId: string) => {
  const res = await axios.get(`${PRODUCT_URL}/products/${productId}`);
  return res.data.data;
};

// Update product stock (simple approach: client computes new stock and updates)
// NOTE: better if Product Service exposes an atomic decrement API.
export const updateProduct = async (productId: string, payload: any) => {
  const res = await axios.patch(`${PRODUCT_URL}/products/${productId}`, payload);
  return res.data.data;
};
