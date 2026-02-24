import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import MenuCard from './MenuCard';
import cartReducer from '@/store/cartSlice';

// Mock next/image
jest.mock('next/image', () => {
    const MockImage = (props: Record<string, unknown>) => {
        // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
        return React.createElement('img', {
            src: props.src,
            alt: props.alt,
            'data-testid': 'menu-item-image',
        });
    };
    MockImage.displayName = 'MockImage';
    return { __esModule: true, default: MockImage };
});

const mockItem = {
    id: 1,
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella and basil',
    price: 12.99,
    imageUrl: 'https://example.com/pizza.jpg',
};

function renderWithStore(ui: React.ReactElement) {
    const store = configureStore({
        reducer: { cart: cartReducer },
    });
    return {
        store,
        ...render(<Provider store={store}>{ui}</Provider>),
    };
}

describe('MenuCard', () => {
    it('should render the item name', () => {
        renderWithStore(<MenuCard item={mockItem} />);
        expect(screen.getByText('Margherita Pizza')).toBeInTheDocument();
    });

    it('should render the item description', () => {
        renderWithStore(<MenuCard item={mockItem} />);
        expect(
            screen.getByText('Classic pizza with fresh mozzarella and basil'),
        ).toBeInTheDocument();
    });

    it('should render the formatted price', () => {
        renderWithStore(<MenuCard item={mockItem} />);
        expect(screen.getByText('$12.99')).toBeInTheDocument();
    });

    it('should render the item image with correct src and alt', () => {
        renderWithStore(<MenuCard item={mockItem} />);
        const img = screen.getByTestId('menu-item-image');
        expect(img).toHaveAttribute('src', 'https://example.com/pizza.jpg');
        expect(img).toHaveAttribute('alt', 'Margherita Pizza');
    });

    it('should show "Add to Cart" button initially', () => {
        renderWithStore(<MenuCard item={mockItem} />);
        expect(screen.getByText('Add to Cart')).toBeInTheDocument();
    });

    it('should change button text to "✓ Added!" after clicking', () => {
        renderWithStore(<MenuCard item={mockItem} />);
        fireEvent.click(screen.getByText('Add to Cart'));
        expect(screen.getByText('✓ Added!')).toBeInTheDocument();
    });

    it('should dispatch addToCart action when button is clicked', () => {
        const { store } = renderWithStore(<MenuCard item={mockItem} />);
        fireEvent.click(screen.getByText('Add to Cart'));

        const state = store.getState();
        expect(state.cart.items).toHaveLength(1);
        expect(state.cart.items[0]).toEqual(
            expect.objectContaining({
                id: 1,
                name: 'Margherita Pizza',
                price: 12.99,
                quantity: 1,
            }),
        );
    });

    it('should increment quantity on multiple clicks', () => {
        const { store } = renderWithStore(<MenuCard item={mockItem} />);

        fireEvent.click(screen.getByText('Add to Cart'));
        // Wait for button text to revert — or just click again
        fireEvent.click(screen.getByRole('button'));

        const state = store.getState();
        expect(state.cart.items[0].quantity).toBe(2);
    });
});
