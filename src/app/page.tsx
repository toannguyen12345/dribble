"use client";

import { ProductCard } from "@/components/ProductCard/index";
import { IProduct } from "@/types/product";

const MOCK_PRODUCTS: IProduct[] = [
  {
    id: "1",
    title: "Hometeam - Work Jacket",
    imageUrl: "https://picsum.photos/seed/product1/800/600",
    author: {
      id: "1",
      name: "Hannah Smith",
      avatarUrl: "https://picsum.photos/seed/avatar1/100/100",
      isPro: true,
      membershipType: "team",
    },
    stats: {
      likes: 1,
      views: 185,
    },
    tags: ["Branding", "Product Design"],
  },
  {
    id: "2",
    title: "Modern UI Design System",
    imageUrl: "https://picsum.photos/seed/product2/800/600",
    author: {
      id: "2",
      name: "John Doe",
      avatarUrl: "https://picsum.photos/seed/avatar2/100/100",
      isPro: false,
      membershipType: "none",
    },
    stats: {
      likes: 42,
      views: 1250,
    },
    tags: ["Web Design", "Product Design"],
  },
  {
    id: "3",
    title: "Brand Identity - Coffee Shop",
    imageUrl: "https://picsum.photos/seed/product3/800/600",
    author: {
      id: "3",
      name: "Sarah Johnson",
      avatarUrl: "https://picsum.photos/seed/avatar3/100/100",
      isPro: true,
      membershipType: "team",
    },
    stats: {
      likes: 128,
      views: 3420,
    },
    tags: ["Branding", "Illustration", "Typography"],
  },
  {
    id: "4",
    title: "Mobile App Redesign",
    imageUrl: "https://picsum.photos/seed/product4/800/600",
    author: {
      id: "4",
      name: "Mike Chen",
      avatarUrl: "https://picsum.photos/seed/avatar4/100/100",
      isPro: true,
      membershipType: "pro",
    },
    stats: {
      likes: 89,
      views: 2100,
    },
    tags: ["Mobile", "Product Design"],
  },
  {
    id: "5",
    title: "E-commerce Dashboard",
    imageUrl: "https://picsum.photos/seed/product5/800/600",
    author: {
      id: "5",
      name: "Emma Wilson",
      avatarUrl: "https://picsum.photos/seed/avatar5/100/100",
      isPro: false,
      membershipType: "none",
    },
    stats: {
      likes: 56,
      views: 890,
    },
    tags: ["Web Design", "Product Design"],
  },
  {
    id: "6",
    title: "Portfolio Website Design",
    imageUrl: "https://picsum.photos/seed/product6/800/600",
    author: {
      id: "6",
      name: "Alex Turner",
      avatarUrl: "https://picsum.photos/seed/avatar6/100/100",
      isPro: true,
      membershipType: "team",
    },
    stats: {
      likes: 234,
      views: 5670,
    },
    tags: ["Web Design", "Typography", "Animation"],
  },
  {
    id: "7",
    title: "3D Animation Reel",
    imageUrl: "https://picsum.photos/seed/product7/800/600",
    author: {
      id: "7",
      name: "Lisa Anderson",
      avatarUrl: "https://picsum.photos/seed/avatar7/100/100",
      isPro: true,
      membershipType: "pro",
    },
    stats: {
      likes: 312,
      views: 4890,
    },
    tags: ["Animation", "Illustration"],
  },
  {
    id: "8",
    title: "Print Magazine Layout",
    imageUrl: "https://picsum.photos/seed/product8/800/600",
    author: {
      id: "8",
      name: "David Brown",
      avatarUrl: "https://picsum.photos/seed/avatar8/100/100",
      isPro: false,
      membershipType: "none",
    },
    stats: {
      likes: 67,
      views: 1340,
    },
    tags: ["Print", "Typography"],
  },
  {
    id: "9",
    title: "Logo Design Collection",
    imageUrl: "https://picsum.photos/seed/product9/800/600",
    author: {
      id: "9",
      name: "Maria Garcia",
      avatarUrl: "https://picsum.photos/seed/avatar9/100/100",
      isPro: true,
      membershipType: "team",
    },
    stats: {
      likes: 445,
      views: 7820,
    },
    tags: ["Branding", "Illustration"],
  },
  {
    id: "10",
    title: "App Icon Set",
    imageUrl: "https://picsum.photos/seed/product10/800/600",
    author: {
      id: "10",
      name: "James Wilson",
      avatarUrl: "https://picsum.photos/seed/avatar10/100/100",
      isPro: true,
      membershipType: "pro",
    },
    stats: {
      likes: 198,
      views: 3210,
    },
    tags: ["Mobile", "Product Design"],
  },
  {
    id: "11",
    title: "Social Media Campaign",
    imageUrl: "https://picsum.photos/seed/product11/800/600",
    author: {
      id: "11",
      name: "Sophia Martinez",
      avatarUrl: "https://picsum.photos/seed/avatar11/100/100",
      isPro: false,
      membershipType: "none",
    },
    stats: {
      likes: 89,
      views: 1560,
    },
    tags: ["Branding", "Web Design"],
  },
  {
    id: "12",
    title: "Corporate Branding",
    imageUrl: "https://picsum.photos/seed/product12/800/600",
    author: {
      id: "12",
      name: "Daniel Lee",
      avatarUrl: "https://picsum.photos/seed/avatar12/100/100",
      isPro: true,
      membershipType: "team",
    },
    stats: {
      likes: 276,
      views: 5430,
    },
    tags: ["Branding", "Typography", "Print"],
  },
];

export default function Home() {
  const handleLike = (productId: string) => {
    console.log("Liked product:", productId);
  };

  const handleBookmark = (productId: string) => {
    console.log("Bookmarked product:", productId);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
        </h1>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MOCK_PRODUCTS.map((product) => (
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
  );
}
