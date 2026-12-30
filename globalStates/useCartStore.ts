import { create } from "zustand";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image?: string;
  quantity: number;
}

export interface BackendCartItem {
  productId: number;
  quantity: number;
  product: {
    name: string;
    price: number;
    image?: string;
  };
}

export interface CartPayload {
  cart: CartItem[];
  count: number;
}

interface CartState {
  cart: CartItem[];
  count: number;
  UpdateCart: (payload: CartPayload) => void;
  clearCart: () => void;
  addToCart: (
    product: Omit<CartItem, "quantity">,
    quantity?: number,
  ) => Promise<void>;
}

const API_BASE_URL = "http://localhost:3100";

export const useCartStore = create<CartState>((set, get) => ({
  cart: [],
  count: 0,

  UpdateCart: ({ cart, count }) =>
    set({
      cart,
      count: count ?? 0,
    }),

  clearCart: () => set({ cart: [], count: 0 }),

  addToCart: async (product, quantity = 1) => {
    const previousCart = get().cart;
    const previousCount = get().count;

    set((state) => {
      const existing = state.cart.find((item) => item.id === product.id);
      const updatedCart = existing
        ? state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        : [...state.cart, { ...product, quantity }];

      return {
        cart: updatedCart,
        count: state.count + quantity,
      };
    });

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          productId: product.id,
          quantity,
        }),
      });

      if (!res.ok) {
        throw new Error(`Cart sync failed with status ${res.status}`);
      }
      // Optional: if POST /cart returns { cart, count } from your backend,
      // reconcile directly instead of trusting the optimistic count:
      // const data = await res.json();
      // if (Array.isArray(data.cart) && typeof data.count === "number") {
      //   set({ cart: mapBackendCart(data.cart), count: data.count });
      // }
    } catch (err) {
      console.error("Sync failed, rolling back cart:", err);
      set({ cart: previousCart, count: previousCount });
    }
  },
}));

export function mapBackendCart(items: BackendCartItem[]): CartItem[] {
  return items.map((item) => ({
    id: item.productId,
    name: item.product.name,
    price: item.product.price,
    image: item.product.image,
    quantity: item.quantity,
  }));
}
