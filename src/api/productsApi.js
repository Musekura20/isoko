import api from "./axios";

export async function getGroceries() {
  const response = await api.get("/products/category/groceries");

  return response.data.products;
}
