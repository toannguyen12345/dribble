import { useState, useEffect } from "react";
import { IProduct } from "@/types/product";
import productsData from "@/Data/products.json";

export function useProducts() {
  const [productList, setProductList] = useState<IProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setProductList(productsData as IProduct[]);
      setIsLoading(false);
    } catch (_err) {
      setError("Failed to load products");
      setIsLoading(false);
    }
  }, []);

  return { products: productList, loading: isLoading, error };
}
