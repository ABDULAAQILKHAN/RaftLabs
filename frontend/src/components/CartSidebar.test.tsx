import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import CartSidebar from './CartSidebar';
import cartReducer, { addToCart } from '@/store/cartSlice';

// Mock next/image
jest.mock('next/image', () => {
    const MockImage = (props: Record<string, unknown>) => {
        return React.createElement('img', {
            src: props.src,
            alt: props.alt,
        });
    };
    MockImage.displayName = 'MockImage';
    return { __esModule: true, default: MockImage };
});

// Mock next/link
jest.mock('next/link', () => {
    const MockLink = ({ children, href, ...props }: { children: React.ReactNode; href: string;[key: string]: unknown }) => {
        return React.createElement('a', { href, ...props }, children);
    };
    MockLink.displayName = 'MockLink';
    return { __esModule: true, default: MockLink };
});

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

function createStoreWithItems(items: typeof mockItem[] = []) {
    const store = configureStore({
        reducer: { cart: cartReducer },
    });
    items.forEach((item) => store.dispatch(addToCart(item)));
    return store;
}

function renderSidebar(store: ReturnType<typeof createStoreWithItems>, open = true) {
    const onClose = jest.fn();
    const result = render(
        <Provider store={store}>
            <CartSidebar open={open} onClose={onClose} />
        </Provider>,
    );
    return { ...result, onClose, store };
}

describe('CartSidebar', () => {
    describe('empty state', () => {
        it('should show empty cart message when no items', () => {
            const store = createStoreWithItems();
            renderSidebar(store);
            expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
        });

        it('should render the "Your Cart" heading', () => {
            const store = createStoreWithItems();
            renderSidebar(store);
            expect(screen.getByText('Your Cart')).toBeInTheDocument();
        });
    });

    describe('with items', () => {
        it('should render item names', () => {
            const store = createStoreWithItems([mockItem, mockItem2]);
            renderSidebar(store);
            expect(screen.getByText('Margherita Pizza')).toBeInTheDocument();
            expect(screen.getByText('Cheeseburger')).toBeInTheDocument();
        });

        it('should render item prices', () => {
            const store = createStoreWithItems([mockItem]);
            renderSidebar(store);
            // Price appears twice: once per item and once as total
            const priceElements = screen.getAllByText('$12.99');
            expect(priceElements.length).toBeGreaterThanOrEqual(1);
        });

        it('should render item quantities', () => {
            const store = createStoreWithItems([mockItem]);
            renderSidebar(store);
            expect(screen.getByText('1')).toBeInTheDocument();
        });

        it('should render total price', () => {
            const store = createStoreWithItems([mockItem, mockItem2]);
            renderSidebar(store);
            // Total: 12.99 + 9.99 = 22.98
            expect(screen.getByText('$22.98')).toBeInTheDocument();
        });

        it('should increment quantity when + button is clicked', () => {
            const store = createStoreWithItems([mockItem]);
            renderSidebar(store);

            const plusButton = screen.getByText('+');
            fireEvent.click(plusButton);

            expect(store.getState().cart.items[0].quantity).toBe(2);
        });

        it('should remove item when − button is clicked with quantity 1', () => {
            const store = createStoreWithItems([mockItem]);
            renderSidebar(store);

            const minusButton = screen.getByText('−');
            fireEvent.click(minusButton);

            expect(store.getState().cart.items).toHaveLength(0);
        });

        it('should render checkout link pointing to /checkout', () => {
            const store = createStoreWithItems([mockItem]);
            renderSidebar(store);

            const checkoutLink = screen.getByText('Checkout');
            expect(checkoutLink).toHaveAttribute('href', '/checkout');
        });
    });

    describe('close button', () => {
        it('should call onClose when close button is clicked', () => {
            const store = createStoreWithItems();
            const { onClose } = renderSidebar(store);

            // The close button has an SVG inside; find the button by role
            const buttons = screen.getAllByRole('button');
            // The close button is the first button in the sidebar
            fireEvent.click(buttons[0]);

            expect(onClose).toHaveBeenCalledTimes(1);
        });
    });
});
