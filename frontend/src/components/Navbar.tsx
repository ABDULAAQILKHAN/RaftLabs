'use client';

import Link from 'next/link';
import { useSelector } from 'react-redux';
import { selectCartCount } from '@/store/cartSlice';
import { useState } from 'react';
import CartSidebar from './CartSidebar';

export default function Navbar() {
    const cartCount = useSelector(selectCartCount);
    const [cartOpen, setCartOpen] = useState(false);

    return (
        <>
            <nav className="sticky top-0 z-40 w-full backdrop-blur-xl bg-zinc-950/80 border-b border-zinc-800/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-shadow">
                                <span className="text-white text-lg">🍔</span>
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">
                                RaftLabs Assignment by Aaqil khan
                            </span>
                        </Link>

                        <button
                            onClick={() => setCartOpen(true)}
                            className="relative p-2.5 rounded-xl bg-zinc-800/50 hover:bg-zinc-700/50 border border-zinc-700/50 hover:border-zinc-600 transition-all duration-200 group cursor-pointer"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5 text-zinc-300 group-hover:text-white transition-colors"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.5}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
                                />
                            </svg>
                            {cartCount > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 h-5 min-w-5 flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white text-[11px] font-bold px-1 shadow-lg shadow-orange-500/30 animate-in zoom-in">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
        </>
    );
}
