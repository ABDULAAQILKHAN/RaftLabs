import cartReducer, {
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    selectCartItems,
    selectCartTotal,
    selectCartCount,
    CartItem,
} from './cartSlice';

describe('cartSlice', () => {
    const mockItem = {
        id: 1,
        name: 'Margherita Pizza',
        price: 12.99,
        imageUrl: 'https://example.com/pizza.jpg',
    };

    const mockItem2 = {
        id: 2,
        name: 'Cheeseburger',
        price: 9.99,
        imageUrl: 'https://example.com/burger.jpg',
    };

    const emptyState = { items: [] as CartItem[] };

    describe('addToCart', () => {
        it('should add a new item with quantity 1', () => {
            const state = cartReducer(emptyState, addToCart(mockItem));

            expect(state.items).toHaveLength(1);
            expect(state.items[0]).toEqual({ ...mockItem, quantity: 1 });
        });

        it('should increment quantity for an existing item', () => {
            const stateWithItem = {
                items: [{ ...mockItem, quantity: 1 }],
            };

            const state = cartReducer(stateWithItem, addToCart(mockItem));

            expect(state.items).toHaveLength(1);
            expect(state.items[0].quantity).toBe(2);
        });

        it('should add multiple different items', () => {
            let state = cartReducer(emptyState, addToCart(mockItem));
            state = cartReducer(state, addToCart(mockItem2));

            expect(state.items).toHaveLength(2);
        });
    });

    describe('removeFromCart', () => {
        it('should remove an item by ID', () => {
            const stateWithItems = {
                items: [
                    { ...mockItem, quantity: 1 },
                    { ...mockItem2, quantity: 2 },
                ],
            };

            const state = cartReducer(stateWithItems, removeFromCart(1));

            expect(state.items).toHaveLength(1);
            expect(state.items[0].id).toBe(2);
        });

        it('should do nothing when removing a non-existent item', () => {
            const stateWithItem = {
                items: [{ ...mockItem, quantity: 1 }],
            };

            const state = cartReducer(stateWithItem, removeFromCart(999));

            expect(state.items).toHaveLength(1);
        });
    });

    describe('updateQuantity', () => {
        it('should update quantity to the specified value', () => {
            const stateWithItem = {
                items: [{ ...mockItem, quantity: 1 }],
            };

            const state = cartReducer(
                stateWithItem,
                updateQuantity({ id: 1, quantity: 5 }),
            );

            expect(state.items[0].quantity).toBe(5);
        });

        it('should remove item when quantity is set to 0', () => {
            const stateWithItem = {
                items: [{ ...mockItem, quantity: 1 }],
            };

            const state = cartReducer(
                stateWithItem,
                updateQuantity({ id: 1, quantity: 0 }),
            );

            expect(state.items).toHaveLength(0);
        });

        it('should remove item when quantity is negative', () => {
            const stateWithItem = {
                items: [{ ...mockItem, quantity: 1 }],
            };

            const state = cartReducer(
                stateWithItem,
                updateQuantity({ id: 1, quantity: -1 }),
            );

            expect(state.items).toHaveLength(0);
        });
    });

    describe('clearCart', () => {
        it('should remove all items from cart', () => {
            const stateWithItems = {
                items: [
                    { ...mockItem, quantity: 2 },
                    { ...mockItem2, quantity: 3 },
                ],
            };

            const state = cartReducer(stateWithItems, clearCart());

            expect(state.items).toHaveLength(0);
        });
    });

    describe('selectors', () => {
        const stateWithItems = {
            cart: {
                items: [
                    { ...mockItem, quantity: 2 },   // 12.99 * 2 = 25.98
                    { ...mockItem2, quantity: 3 },   // 9.99 * 3 = 29.97
                ],
            },
        };

        it('selectCartItems should return all items', () => {
            expect(selectCartItems(stateWithItems)).toHaveLength(2);
        });

        it('selectCartTotal should return the sum of price * quantity', () => {
            const total = selectCartTotal(stateWithItems);
            expect(total).toBeCloseTo(55.95, 2);
        });

        it('selectCartCount should return total item count', () => {
            expect(selectCartCount(stateWithItems)).toBe(5);
        });

        it('selectCartTotal should return 0 for empty cart', () => {
            expect(selectCartTotal({ cart: { items: [] } })).toBe(0);
        });

        it('selectCartCount should return 0 for empty cart', () => {
            expect(selectCartCount({ cart: { items: [] } })).toBe(0);
        });
    });
});
