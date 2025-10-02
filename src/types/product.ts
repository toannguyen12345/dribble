export interface IProduct {
  id: string;
  title: string;
  imageUrl: string;
  author: IAuthor;
  stats: IProductStats;
  tags: string[];
}

export interface IAuthor {
  id: string;
  name: string;
  avatarUrl: string;
  isPro: boolean;
  membershipType: "pro" | "team" | "none";
}

export interface IProductStats {
  likes: number;
  views: number;
}
