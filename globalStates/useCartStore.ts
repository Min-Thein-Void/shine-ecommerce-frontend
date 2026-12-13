import { getCart } from "@/services/Cart/cart.service";
import { create } from "zustand";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image?: string;
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  count: number;
  setCart: (backendresponse: CartItem[]) => void;
  addToCart: (product: CartItem) => Promise<void>;
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],
  count: 0,

  setCart: (backendresponse) =>
    set({
      cart: backendresponse,
      count: backendresponse.reduce((total, item) => total + item.quantity, 0),
    }),

  addToCart: async (product) => {
    set((state) => {
      const existing = state.cart.find((i) => i.id === product.id);

      const updatedCart = existing
        ? state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          )
        : [...state.cart, { ...product, quantity: 1 }];

      return {
        cart: updatedCart,
        count: updatedCart.reduce((total, item) => total + item.quantity, 0),
      };
    });

    try {
      const token = localStorage.getItem("token");

      await fetch("http://localhost:3100/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product.id,
          quantity: 1,
        }),
      });
    } catch (err) {
      console.error("Sync failed", err);
    }
  },
}));
