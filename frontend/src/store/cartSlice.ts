import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
    id: number;
    name: string;
    price: number;
    imageUrl: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
}

function loadCartFromStorage(): CartItem[] {
    if (typeof window === 'undefined') return [];
    try {
        const data = localStorage.getItem('cart');
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

function saveCartToStorage(items: CartItem[]) {
    if (typeof window === 'undefined') return;
    localStorage.setItem('cart', JSON.stringify(items));
}

const initialState: CartState = {
    items: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        hydrateCart(state) {
            state.items = loadCartFromStorage();
        },
        addToCart(state, action: PayloadAction<Omit<CartItem, 'quantity'>>) {
            const existing = state.items.find((i) => i.id === action.payload.id);
            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({ ...action.payload, quantity: 1 });
            }
            saveCartToStorage(state.items);
        },
        removeFromCart(state, action: PayloadAction<number>) {
            state.items = state.items.filter((i) => i.id !== action.payload);
            saveCartToStorage(state.items);
        },
        updateQuantity(
            state,
            action: PayloadAction<{ id: number; quantity: number }>
        ) {
            const item = state.items.find((i) => i.id === action.payload.id);
            if (item) {
                if (action.payload.quantity <= 0) {
                    state.items = state.items.filter((i) => i.id !== action.payload.id);
                } else {
                    item.quantity = action.payload.quantity;
                }
            }
            saveCartToStorage(state.items);
        },
        clearCart(state) {
            state.items = [];
            saveCartToStorage(state.items);
        },
    },
});

export const { hydrateCart, addToCart, removeFromCart, updateQuantity, clearCart } =
    cartSlice.actions;

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartTotal = (state: { cart: CartState }) =>
    state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const selectCartCount = (state: { cart: CartState }) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export default cartSlice.reducer;
