import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
}

export interface OrderItem {
    id: number;
    menuItemId: number;
    quantity: number;
    price: number;
    menuItem: MenuItem;
}

export interface Order {
    id: number;
    customerName: string;
    customerAddress: string;
    customerPhone: string;
    status: 'ORDER_RECEIVED' | 'PREPARING' | 'OUT_FOR_DELIVERY';
    createdAt: string;
    orderItems: OrderItem[];
}

export interface CreateOrderRequest {
    customerName: string;
    customerAddress: string;
    customerPhone: string;
    items: { menuItemId: number; quantity: number }[];
}

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_API_URL }),
    endpoints: (builder) => ({
        getMenu: builder.query<MenuItem[], void>({
            query: () => '/menu',
        }),
        createOrder: builder.mutation<Order, CreateOrderRequest>({
            query: (body) => ({
                url: '/orders',
                method: 'POST',
                body,
            }),
        }),
        getOrder: builder.query<Order, number>({
            query: (id) => `/orders/${id}`,
        }),
    }),
});

export const {
    useGetMenuQuery,
    useCreateOrderMutation,
    useGetOrderQuery,
} = apiSlice;
