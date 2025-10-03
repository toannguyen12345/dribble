"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "@/components/ProductCard/index";
import { TagBar } from "@/components/TagBar/TagBar";
import { SortOption } from "@/components/FilterDropdown/filter";
import { useTags } from "@/hooks/useTags";
import { useProducts } from "@/hooks/useProducts";

export function HomePage() {
  const { products, loading, error } = useProducts();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const tags = useTags(products);

  const filteredAndSortedProducts = useMemo(() => {
    let filteredProducts = selectedTag
      ? products.filter((product) => product.tags.includes(selectedTag))
      : products;

    if (sortBy === "popular") {
      filteredProducts = [...filteredProducts].sort(
        (a, b) => b.stats.views - a.stats.views
      );
    } else {
      filteredProducts = [...filteredProducts].sort(
        (a, b) => b.stats.likes - a.stats.likes
      );
    }

    return filteredProducts;
  }, [products, selectedTag, sortBy]);

  const handleLike = (productId: string) => {
    console.log("Liked product:", productId);
  };

  const handleBookmark = (productId: string) => {
    console.log("Bookmarked product:", productId);
  };

  const handleTagSelect = (tag: string | null) => {
    setSelectedTag(tag);
  };

  const handleSortChange = (newSortBy: SortOption) => {
    setSortBy(newSortBy);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-lg text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TagBar
        tags={tags}
        sortBy={sortBy}
        onTagSelect={handleTagSelect}
        onSortChange={handleSortChange}
      />

      <div className="p-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-8 text-3xl font-bold text-gray-900">
            {selectedTag ? `${selectedTag} Designs` : "All Designs"}
          </h1>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onLike={handleLike}
                onBookmark={handleBookmark}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
