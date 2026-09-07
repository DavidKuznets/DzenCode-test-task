import axios from "axios";
import type { Order, Product } from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:4000/api",
});

export const fetchOrders = async (): Promise<Order[]> =>
  (await api.get<Order[]>("/orders")).data;
export const fetchProducts = async (): Promise<Product[]> =>
  (await api.get<Product[]>("/products")).data;
export const deleteOrder = async (id: number): Promise<void> => {
  await api.delete(`/orders/${id}`);
};
