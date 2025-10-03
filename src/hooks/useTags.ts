import { useMemo } from "react";
import { IProduct } from "@/types/product";

export function useTags(products: IProduct[]) {
  const tags = useMemo(() => {
    const allTags = products.flatMap((product) => product.tags);
    const uniqueTags = Array.from(new Set(allTags));
    return uniqueTags.sort();
  }, [products]);

  return tags;
}
