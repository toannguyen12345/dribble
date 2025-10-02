"use client";

import { Heart, Eye, Bookmark } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { IProduct } from "@/types/product";

interface IProductCardProps {
  product: IProduct;
  onLike?: (productId: string) => void;
  onBookmark?: (productId: string) => void;
}

export default function ProductCard({
  product,
  onLike,
  onBookmark,
}: IProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
    onLike?.(product.id);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
    onBookmark?.(product.id);
  };

  return (
    <div className="group w-full max-w-sm overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-xl">
      <div
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-gray-100"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-4">
            <h3
              className={`max-w-[60%] truncate text-base font-semibold text-white transition-all duration-300 ${
                isHovered
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
            >
              {product.title}
            </h3>

            <div
              className={`flex gap-2 transition-all duration-300 ${
                isHovered
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
            >
              <button
                onClick={handleBookmark}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white transition-all duration-200 hover:scale-110 hover:shadow-lg"
                aria-label="Bookmark"
              >
                <Bookmark
                  className={`h-5 w-5 transition-colors ${
                    isBookmarked
                      ? "fill-gray-900 text-gray-900"
                      : "text-gray-900"
                  }`}
                />
              </button>

              <button
                onClick={handleLike}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white transition-all duration-200 hover:scale-110 hover:shadow-lg"
                aria-label="Like"
              >
                <Heart
                  className={`h-5 w-5 transition-colors ${
                    isLiked ? "fill-red-500 text-red-500" : "text-gray-900"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <div className="relative h-8 w-8 overflow-hidden rounded-full bg-gray-200">
            <Image
              src={product.author.avatarUrl}
              alt={product.author.name}
              fill
              className="object-cover"
            />
          </div>

          <span className="text-sm font-medium text-gray-900">
            {product.author.name}
          </span>

          {product.author.isPro && (
            <span className="rounded bg-gray-200 px-2 py-0.5 text-xs font-semibold uppercase text-gray-600">
              PRO
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Heart className="h-4 w-4" />
            <span>{product.stats.likes}</span>
          </div>

          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>{product.stats.views}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
