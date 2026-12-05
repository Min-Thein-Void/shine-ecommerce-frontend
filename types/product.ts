import { AuthUser } from "@/globalStates/useAuthStore";
import { Category } from "./category";

export type ProductImage = {
  id: number;
  image: string;
  productId: number;
};

export type Review = {
  id: number;
  rating: number;
  comment?: string;
  user: AuthUser;
};

export type Product = {
  id: number;
  name: string;
  description: string | null;
  image: string | null;

  images?: ProductImage[];

  price: number;
  stock: number;

  categoryId: number;

  category: Category | null;

  reviews?: Review[];

  isDeleted: boolean;

  _count?: {
    orderItems: number;
  };

  createdAt: string;
  updatedAt: string;
};
