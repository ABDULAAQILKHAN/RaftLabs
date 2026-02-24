'use client';

import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
    selectCartItems,
    selectCartTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
} from '@/store/cartSlice';
import { useCreateOrderMutation } from '@/store/apiSlice';

export default function CheckoutPage() {
    const items = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const dispatch = useDispatch();
    const router = useRouter();
    const [createOrder, { isLoading }] = useCreateOrderMutation();

    const [form, setForm] = useState({
        customerName: '',
        customerAddress: '',
        customerPhone: '',
    });
    const [formError, setFormError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormError('');

        if (!form.customerName || !form.customerAddress || !form.customerPhone) {
            setFormError('Please fill in all delivery details.');
            return;
        }
        if (items.length === 0) {
            setFormError('Your cart is empty.');
            return;
        }

        try {
            const result = await createOrder({
                ...form,
                items: items.map((item) => ({
                    menuItemId: item.id,
                    quantity: item.quantity,
                })),
            }).unwrap();

            dispatch(clearCart());
            router.push(`/order/${result.id}`);
        } catch {
            setFormError('Failed to place order. Please try again.');
        }
    };

    if (items.length === 0) {
        return (
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-800/50 mb-6">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-10 w-10 text-zinc-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
                        />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Cart is empty</h2>
                <p className="text-zinc-400 mb-6">
                    Add some items from the menu to get started.
                </p>
                <Link
                    href="/"
                    className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-semibold hover:from-orange-600 hover:to-rose-600 transition-all"
                >
                    Browse Menu
                </Link>
            </main>
        );
    }

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-3 space-y-4">
                    <h2 className="text-lg font-semibold text-zinc-300 mb-4">
                        Order Summary ({items.length} {items.length === 1 ? 'item' : 'items'})
                    </h2>
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="flex gap-4 bg-zinc-900/50 rounded-xl p-4 border border-zinc-800/50"
                        >
                            <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                <Image
                                    src={item.imageUrl}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                    sizes="80px"
                                />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-white font-medium">{item.name}</h3>
                                <p className="text-orange-400 font-semibold text-sm">
                                    ${item.price.toFixed(2)} each
                                </p>
                                <div className="flex items-center gap-3 mt-2">
                                    <button
                                        onClick={() =>
                                            dispatch(
                                                updateQuantity({
                                                    id: item.id,
                                                    quantity: item.quantity - 1,
                                                })
                                            )
                                        }
                                        className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-300 text-sm cursor-pointer transition-colors"
                                    >
                                        −
                                    </button>
                                    <span className="text-white font-medium text-sm min-w-[20px] text-center">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() =>
                                            dispatch(
                                                updateQuantity({
                                                    id: item.id,
                                                    quantity: item.quantity + 1,
                                                })
                                            )
                                        }
                                        className="w-7 h-7 rounded-lg bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-300 text-sm cursor-pointer transition-colors"
                                    >
                                        +
                                    </button>
                                    <button
                                        onClick={() => dispatch(removeFromCart(item.id))}
                                        className="ml-auto text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                            />
                                        </svg>
                                    </button>
                                    <span className="text-white font-semibold">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50">
                        <span className="text-zinc-400 text-lg">Total</span>
                        <span className="text-2xl font-bold text-white">
                            ${total.toFixed(2)}
                        </span>
                    </div>
                </div>

                {/* Delivery Form */}
                <div className="lg:col-span-2">
                    <div className="sticky top-24 bg-zinc-900/50 rounded-2xl border border-zinc-800/50 p-6">
                        <h2 className="text-lg font-semibold text-white mb-5">
                            Delivery Details
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm text-zinc-400 mb-1.5">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={form.customerName}
                                    onChange={(e) =>
                                        setForm({ ...form, customerName: e.target.value })
                                    }
                                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/20 transition-colors"
                                    placeholder="Aaqil Khan"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-zinc-400 mb-1.5">
                                    Delivery Address
                                </label>
                                <textarea
                                    value={form.customerAddress}
                                    onChange={(e) =>
                                        setForm({ ...form, customerAddress: e.target.value })
                                    }
                                    rows={3}
                                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/20 transition-colors resize-none"
                                    placeholder="136 - Khizrabad, Khajrana, Indore"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-zinc-400 mb-1.5">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    value={form.customerPhone}
                                    onChange={(e) =>
                                        setForm({ ...form, customerPhone: e.target.value })
                                    }
                                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/20 transition-colors"
                                    placeholder="+91 8989680289"
                                />
                            </div>

                            {formError && (
                                <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                                    {formError}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-semibold hover:from-orange-600 hover:to-rose-600 shadow-lg shadow-orange-500/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg
                                            className="animate-spin h-4 w-4"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                            />
                                        </svg>
                                        Placing Order…
                                    </span>
                                ) : (
                                    `Place Order — $${total.toFixed(2)}`
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
