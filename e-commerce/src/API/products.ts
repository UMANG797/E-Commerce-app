import axios from "axios";
import type { Product } from "../types/index";

export const fetchProducts = async (
  limit = 8,
  skip = 0,
  search = "",
  sort = ""
) => {
  let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
  if (search) url += `&q=${search}`;
  const response = await axios.get(url);
  const products: Product[] = response.data.products;

  if (sort === "price-asc") products.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") products.sort((a, b) => b.price - a.price);
  if (sort === "rating-desc") products.sort((a, b) => b.rating - a.rating);

  return { products, total: response.data.total };
};

export const fetchProductById = async (id: number) => {
  const response = await axios.get(`https://dummyjson.com/products/${id}`);
  return response.data as Product;
};
