"use client";

import { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import type { Product } from "@/types/product";
import type { CartItem } from "@/types/cart";

interface CartState {
  items: CartItem[];
  isLoading: boolean; // now part of the single state object, not a separate useState
}

type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: { productId: number; size: string; color: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: number; size: string; color: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "HYDRATE"; payload: CartItem[] }; // loads persisted cart after mount, also flips isLoading off

const CartContext = createContext<{
  state: CartState;
  addItem: (item: CartItem) => void;
  removeItem: (productId: number, size: string, color: string) => void;
  updateQuantity: (productId: number, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isLoading: boolean;
} | null>(null);

function persistCart(items: CartItem[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem("cart", JSON.stringify(items));
  }
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    // Single action that both loads persisted items AND marks loading as done —
    // this means the effect below only needs ONE dispatch call, not two setState calls
    case "HYDRATE":
      return { items: action.payload, isLoading: false };

    case "ADD_ITEM": {
      const existingIndex = state.items.findIndex(
        (i) =>
          i.product.id === action.payload.product.id &&
          i.selectedSize === action.payload.selectedSize &&
          i.selectedColor === action.payload.selectedColor
      );
      let updatedItems: CartItem[];
      if (existingIndex > -1) {
        updatedItems = [...state.items];
        updatedItems[existingIndex].quantity += action.payload.quantity;
      } else {
        updatedItems = [...state.items, action.payload];
      }
      persistCart(updatedItems);
      return { ...state, items: updatedItems };
    }

    case "REMOVE_ITEM": {
      const updatedItems = state.items.filter(
        (i) =>
          !(
            i.product.id === action.payload.productId &&
            i.selectedSize === action.payload.size &&
            i.selectedColor === action.payload.color
          )
      );
      persistCart(updatedItems);
      return { ...state, items: updatedItems };
    }

    case "UPDATE_QUANTITY": {
      const updatedItems = state.items.map((i) =>
        i.product.id === action.payload.productId &&
        i.selectedSize === action.payload.size &&
        i.selectedColor === action.payload.color
          ? { ...i, quantity: Math.max(1, action.payload.quantity) }
          : i
      );
      persistCart(updatedItems);
      return { ...state, items: updatedItems };
    }

    case "CLEAR_CART":
      persistCart([]);
      return { ...state, items: [] };

    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  // isLoading starts true — stays true until the HYDRATE action fires after mount
  const [state, dispatch] = useReducer(cartReducer, { items: [], isLoading: true });

  useEffect(() => {
    const saved = localStorage.getItem("cart");
    let items: CartItem[] = [];
    if (saved) {
      try {
        items = JSON.parse(saved);
      } catch {
        // Corrupted data in localStorage — ignore and start fresh
        items = [];
      }
    }
    // Single dispatch — sets both items and isLoading:false in one state update
    dispatch({ type: "HYDRATE", payload: items });
  }, []);

  const addItem = (item: CartItem) => dispatch({ type: "ADD_ITEM", payload: item });
  const removeItem = (productId: number, size: string, color: string) =>
    dispatch({ type: "REMOVE_ITEM", payload: { productId, size, color } });
  const updateQuantity = (productId: number, size: string, color: string, quantity: number) =>
    dispatch({ type: "UPDATE_QUANTITY", payload: { productId, size, color, quantity } });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isLoading: state.isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
