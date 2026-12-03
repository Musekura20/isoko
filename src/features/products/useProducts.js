import { useQuery } from "@tanstack/react-query";
import { getGroceries } from "../../api/productsApi";

export function useProducts() {
  return useQuery({
    queryKey: ["products", "groceries"],
    queryFn: getGroceries,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}
