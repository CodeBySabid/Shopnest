"use client"

import CartSummary from '@/components/cart/CartSummary';
import { useCart } from '@/context/CartContext';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, clearCart, totalItems } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <div className="bg-base-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShoppingBag size={40} className="text-base-content/40" />
                </div>
                <h2 className="text-2xl font-bold">Your cart is empty</h2>
                <p className="text-base-content/60 mt-2">
                    Looks like you haven&apos;t added anything yet
                </p>
                <Link href="/products" className="btn btn-primary mt-6">
                    Start Shopping
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Shopping Cart</h1>
                    <p className="text-base-content/60 mt-1">{totalItems} items</p>
                </div>
                <button onClick={clearCart} className="btn btn-ghost btn-sm text-error">
                    <Trash2 size={16} />
                    Clear Cart
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {cartItems.map((item) => (
                        <div
                            key={item._id}
                            className="card card-side bg-base-100 shadow-md p-4 gap-4"
                        >
                            {/* Image */}
                            <Link
                                href={`/products/${item._id}`}
                                className="relative w-24 h-24 shrink-0 bg-base-200 rounded-lg overflow-hidden"
                            >
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-contain p-1"
                                />
                            </Link>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <span className="badge badge-ghost badge-sm">
                                    {item.category}
                                </span>
                                <Link href={`/products/${item._id}`}>
                                    <h3 className="font-semibold mt-1 line-clamp-1 hover:text-primary transition-colors">
                                        {item.name}
                                    </h3>
                                </Link>
                                <p className="text-primary font-bold mt-1">${item.price}</p>

                                {/* Quantity */}
                                <div className="flex items-center gap-3 mt-3">
                                    <div className="flex items-center border border-base-300 rounded-lg overflow-hidden">
                                        <button
                                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                            className="btn btn-ghost btn-xs rounded-none"
                                        >
                                            <Minus size={12} />
                                        </button>
                                        <span className="px-3 text-sm font-semibold">
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                            disabled={item.quantity >= item.stock}
                                            className="btn btn-ghost btn-xs rounded-none"
                                        >
                                            <Plus size={12} />
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="btn btn-ghost btn-xs text-error"
                                    >
                                        <Trash2 size={14} />
                                        Remove
                                    </button>
                                </div>
                            </div>

                            {/* Subtotal */}
                            <div className="text-right hidden sm:block">
                                <p className="text-xs text-base-content/60">Subtotal</p>
                                <p className="font-bold text-lg">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                            </div>
                        </div>
                    ))}

                    <Link href="/products" className="btn btn-ghost btn-sm gap-2">
                        <ArrowLeft size={16} />
                        Continue Shopping
                    </Link>
                </div>

                {/* Summary */}
                <div className="lg:col-span-1">
                    <CartSummary />
                </div>
            </div>
        </div>
    );
};

export default CartPage;