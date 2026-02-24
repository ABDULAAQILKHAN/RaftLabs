'use client';

import { useGetMenuQuery } from '@/store/apiSlice';
import MenuCard from '@/components/MenuCard';

export default function MenuPage() {
  const { data: menuItems, isLoading, error } = useGetMenuQuery();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          Delicious food,{' '}
          <span className="bg-gradient-to-r from-orange-400 to-rose-400 bg-clip-text text-transparent">
            delivered fast
          </span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
          Browse our menu and order your favorite meals. Fresh ingredients,
          crafted with care, straight to your door.
        </p>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-zinc-900/50 rounded-2xl border border-zinc-800/50 overflow-hidden animate-pulse"
            >
              <div className="h-48 bg-zinc-800/50" />
              <div className="p-5 space-y-3">
                <div className="h-5 bg-zinc-800/50 rounded w-3/4" />
                <div className="h-4 bg-zinc-800/50 rounded w-full" />
                <div className="h-4 bg-zinc-800/50 rounded w-1/2" />
                <div className="h-10 bg-zinc-800/50 rounded-xl mt-4" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            Failed to load menu. Is the backend running?
          </div>
        </div>
      )}

      {/* Menu Grid */}
      {menuItems && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </main>
  );
}
