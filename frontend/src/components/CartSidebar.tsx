'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSelector, useDispatch } from 'react-redux';
import {
    selectCartItems,
    selectCartTotal,
    updateQuantity,
    removeFromCart,
} from '@/store/cartSlice';

export default function CartSidebar({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) {
    const items = useSelector(selectCartItems);
    const total = useSelector(selectCartTotal);
    const dispatch = useDispatch();

    return (
        <>
            {/* Overlay */}
            <div
                className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onClose}
            />

            {/* Panel */}
            <div
                className={`fixed top-0 right-0 z-50 h-full w-full max-w-md bg-zinc-950 border-l border-zinc-800/50 shadow-2xl transform transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-5 border-b border-zinc-800/50">
                        <h2 className="text-lg font-bold text-white">Your Cart</h2>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* Items */}
                    <div className="flex-1 overflow-y-auto p-5 space-y-4">
                        {items.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-zinc-500">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-16 w-16 mb-4 opacity-30"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1}
                                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
                                    />
                                </svg>
                                <p className="text-sm">Your cart is empty</p>
                            </div>
                        ) : (
                            items.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex gap-3 bg-zinc-900/50 rounded-xl p-3 border border-zinc-800/50"
                                >
                                    <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                                        <Image
                                            src={item.imageUrl}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                            sizes="64px"
                                        />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-medium text-white truncate">
                                            {item.name}
                                        </h4>
                                        <p className="text-sm text-orange-400 font-semibold">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1.5">
                                            <button
                                                onClick={() =>
                                                    dispatch(
                                                        updateQuantity({
                                                            id: item.id,
                                                            quantity: item.quantity - 1,
                                                        })
                                                    )
                                                }
                                                className="w-6 h-6 rounded-md bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-300 text-xs cursor-pointer transition-colors"
                                            >
                                                −
                                            </button>
                                            <span className="text-sm text-white font-medium w-5 text-center">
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
                                                className="w-6 h-6 rounded-md bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-300 text-xs cursor-pointer transition-colors"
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
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {items.length > 0 && (
                        <div className="p-5 border-t border-zinc-800/50 space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-zinc-400">Total</span>
                                <span className="text-xl font-bold text-white">
                                    ${total.toFixed(2)}
                                </span>
                            </div>
                            <Link
                                href="/checkout"
                                onClick={onClose}
                                className="block w-full text-center py-3 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-semibold hover:from-orange-600 hover:to-rose-600 shadow-lg shadow-orange-500/20 transition-all duration-200"
                            >
                                Checkout
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
