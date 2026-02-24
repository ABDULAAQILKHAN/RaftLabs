'use client';

import { useParams } from 'next/navigation';
import { useGetOrderQuery } from '@/store/apiSlice';
import Link from 'next/link';

const STATUS_STEPS = [
    {
        key: 'ORDER_RECEIVED',
        label: 'Order Received',
        icon: '📋',
        description: 'Your order has been confirmed',
    },
    {
        key: 'PREPARING',
        label: 'Preparing',
        icon: '👨‍🍳',
        description: 'Our chef is preparing your food',
    },
    {
        key: 'OUT_FOR_DELIVERY',
        label: 'Out for Delivery',
        icon: '🚗',
        description: 'Your order is on its way!',
    },
];

function getStatusIndex(status: string) {
    return STATUS_STEPS.findIndex((s) => s.key === status);
}

export default function OrderStatusPage() {
    const params = useParams();
    const id = Number(params.id);

    const { data: order, isLoading, error } = useGetOrderQuery(id, {
        pollingInterval: 5000,
    });

    if (isLoading) {
        return (
            <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="animate-pulse space-y-6">
                    <div className="h-8 bg-zinc-800/50 rounded w-1/3" />
                    <div className="h-24 bg-zinc-800/50 rounded-2xl" />
                    <div className="h-24 bg-zinc-800/50 rounded-2xl" />
                    <div className="h-24 bg-zinc-800/50 rounded-2xl" />
                </div>
            </main>
        );
    }

    if (error || !order) {
        return (
            <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 mb-6">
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
                    Order not found
                </div>
                <br />
                <Link
                    href="/"
                    className="text-orange-400 hover:text-orange-300 underline underline-offset-4"
                >
                    ← Back to Menu
                </Link>
            </main>
        );
    }

    const currentIndex = getStatusIndex(order.status);
    const orderTotal = order.orderItems.reduce((sum, item) => sum + item.price, 0);

    return (
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white">Order #{order.id}</h1>
                    <p className="text-zinc-400 text-sm mt-1">
                        Placed on{' '}
                        {new Date(order.createdAt).toLocaleString('en-US', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                        })}
                    </p>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20">
                    <span className="text-orange-400 text-sm font-medium">
                        Live Tracking
                    </span>
                    <span className="inline-block w-2 h-2 rounded-full bg-orange-400 ml-2 animate-pulse" />
                </div>
            </div>

            {/* Progress Tracker */}
            <div className="bg-zinc-900/50 rounded-2xl border border-zinc-800/50 p-6 mb-8">
                <div className="relative">
                    {STATUS_STEPS.map((step, index) => {
                        const isCompleted = index <= currentIndex;
                        const isActive = index === currentIndex;

                        return (
                            <div key={step.key} className="flex gap-4 relative">
                                {/* Connector Line */}
                                {index < STATUS_STEPS.length - 1 && (
                                    <div className="absolute left-5 top-10 w-0.5 h-[calc(100%-12px)]">
                                        <div
                                            className={`h-full w-full transition-colors duration-500 ${index < currentIndex
                                                    ? 'bg-gradient-to-b from-orange-500 to-orange-500'
                                                    : 'bg-zinc-800'
                                                }`}
                                        />
                                    </div>
                                )}

                                {/* Step Circle */}
                                <div
                                    className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${isActive
                                            ? 'bg-gradient-to-br from-orange-500 to-rose-500 shadow-lg shadow-orange-500/30 ring-4 ring-orange-500/20'
                                            : isCompleted
                                                ? 'bg-gradient-to-br from-orange-500 to-rose-500'
                                                : 'bg-zinc-800 border border-zinc-700'
                                        }`}
                                >
                                    <span className={`text-lg ${isCompleted ? '' : 'grayscale opacity-50'}`}>
                                        {step.icon}
                                    </span>
                                </div>

                                {/* Step Content */}
                                <div className={`pb-8 ${index === STATUS_STEPS.length - 1 ? 'pb-0' : ''}`}>
                                    <h3
                                        className={`font-semibold transition-colors ${isCompleted ? 'text-white' : 'text-zinc-500'
                                            }`}
                                    >
                                        {step.label}
                                    </h3>
                                    <p
                                        className={`text-sm mt-0.5 ${isActive ? 'text-orange-400' : 'text-zinc-500'
                                            }`}
                                    >
                                        {step.description}
                                    </p>
                                    {isActive && (
                                        <div className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                                            <div className="flex gap-1">
                                                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                                                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                                                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                                            </div>
                                            In progress
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Order Details */}
            <div className="bg-zinc-900/50 rounded-2xl border border-zinc-800/50 p-6">
                <h2 className="text-lg font-semibold text-white mb-4">Order Details</h2>

                <div className="space-y-3 mb-4">
                    {order.orderItems.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between py-2"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-zinc-400 text-sm">
                                    {item.quantity}×
                                </span>
                                <span className="text-white text-sm">
                                    {item.menuItem.name}
                                </span>
                            </div>
                            <span className="text-zinc-300 text-sm font-medium">
                                ${item.price.toFixed(2)}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="border-t border-zinc-800/50 pt-4 flex items-center justify-between">
                    <span className="text-zinc-400">Total</span>
                    <span className="text-xl font-bold text-white">
                        ${orderTotal.toFixed(2)}
                    </span>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/50 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div>
                        <span className="text-zinc-500 block">Customer</span>
                        <span className="text-white">{order.customerName}</span>
                    </div>
                    <div>
                        <span className="text-zinc-500 block">Address</span>
                        <span className="text-white">{order.customerAddress}</span>
                    </div>
                    <div>
                        <span className="text-zinc-500 block">Phone</span>
                        <span className="text-white">{order.customerPhone}</span>
                    </div>
                </div>
            </div>

            {/* Back Link */}
            <div className="mt-8 text-center">
                <Link
                    href="/"
                    className="text-orange-400 hover:text-orange-300 text-sm underline underline-offset-4 transition-colors"
                >
                    ← Order more food
                </Link>
            </div>
        </main>
    );
}
