'use client';

import { useDispatch } from 'react-redux';
import { addToCart } from '@/store/cartSlice';
import { MenuItem } from '@/store/apiSlice';
import { useState } from 'react';
import Image from 'next/image';

export default function MenuCard({ item }: { item: MenuItem }) {
    const dispatch = useDispatch();
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        dispatch(
            addToCart({
                id: item.id,
                name: item.name,
                price: item.price,
                imageUrl: item.imageUrl,
            })
        );
        setAdded(true);
        setTimeout(() => setAdded(false), 800);
    };

    return (
        <div className="group relative bg-zinc-900/50 backdrop-blur rounded-2xl border border-zinc-800/50 overflow-hidden hover:border-zinc-700 hover:shadow-2xl hover:shadow-orange-500/5 transition-all duration-300">
            <div className="relative h-48 overflow-hidden">
                <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-zinc-900/80 backdrop-blur-sm border border-zinc-700/50 text-orange-400 font-bold text-sm">
                        ${item.price.toFixed(2)}
                    </span>
                </div>
            </div>

            <div className="p-5">
                <h3 className="text-lg font-semibold text-white mb-1.5 group-hover:text-orange-300 transition-colors">
                    {item.name}
                </h3>
                <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed mb-4">
                    {item.description}
                </p>
                <button
                    onClick={handleAdd}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${added
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                            : 'bg-gradient-to-r from-orange-500 to-rose-500 text-white hover:from-orange-600 hover:to-rose-600 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 active:scale-[0.97]'
                        }`}
                >
                    {added ? '✓ Added!' : 'Add to Cart'}
                </button>
            </div>
        </div>
    );
}
