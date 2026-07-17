"use client";

import { createContext, useContext, useReducer, ReactNode } from "react";
import type { Product } from "@/types/product";
import type { CartItem } from "@/types/cart";

interface CartState {
    items: CartItem[];
}

type CartAction =
    | { type: "ADD_ITEM"; payload: CartItem }
    | { type: "REMOVE_ITEM"; payload: { productId: number; size: string; color: string } }
    | { type: "UPDATE_QUANTITY"; payload: { productId: number; size: string; color: string; quantity: number } }
    | { type: "CLEAR_CART" };

const CartContext = createContext<{
    state: CartState;
    addItem: (item: CartItem) => void;
    removeItem: (productId: number, size: string, color: string) => void;
    updateQuantity: (productId: number, size: string, color: string, quantity: number) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
} | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case "ADD_ITEM": {
            // If same product+size+color already in cart, bump quantity instead of duplicating
            const existingIndex = state.items.findIndex(
                (i) =>
                    i.product.id === action.payload.product.id &&
                    i.selectedSize === action.payload.selectedSize &&
                    i.selectedColor === action.payload.selectedColor
            );
            if (existingIndex > -1) {
                const updated = [...state.items];
                updated[existingIndex].quantity += action.payload.quantity;
                return { items: updated };
            }
            return { items: [...state.items, action.payload] };
        }
        case "REMOVE_ITEM":
            return {
                items: state.items.filter(
                    (i) =>
                        !(
                            i.product.id === action.payload.productId &&
                            i.selectedSize === action.payload.size &&
                            i.selectedColor === action.payload.color
                        )
                ),
            };
        case "UPDATE_QUANTITY":
            return {
                items: state.items.map((i) =>
                    i.product.id === action.payload.productId &&
                        i.selectedSize === action.payload.size &&
                        i.selectedColor === action.payload.color
                        ? { ...i, quantity: Math.max(1, action.payload.quantity) }
                        : i
                ),
            };
        case "CLEAR_CART":
            return { items: [] };
        default:
            return state;
    }
}

export function CartProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });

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
            value={{ state, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}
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