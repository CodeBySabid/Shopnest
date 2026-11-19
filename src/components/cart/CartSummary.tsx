import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import React from 'react';

const CartSummary = () => {
    const {totalPrice, totalItems} = useCart();

    const shipping = totalPrice >= 50 ? 0: 5;
    const grandTotal = totalPrice + shipping;
    const remainingForFree = 50 - totalPrice;
    return (
        <div className="card bg-base-100 shadow-md p-6 sticky top-20">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>

            <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                    <span className="text-base-content/60">Items ({totalItems})</span>
                    <span className="font-medium">${totalPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-base-content/60">Shipping</span>
                    {shipping === 0 ? (
                        <span className="text-success font-medium">FREE</span>
                    ) : (
                        <span className="font-medium">${shipping.toFixed(2)}</span>
                    )}
                </div>
            </div>

            {/* Free shipping progress */}
            {shipping > 0 && (
                <div className="mt-4 p-3 bg-base-200 rounded-lg">
                    <p className="text-xs text-base-content/70">
                        Add <span className="font-bold text-primary">${remainingForFree.toFixed(2)}</span> more for free shipping!
                    </p>
                    <progress
                        className="progress progress-primary w-full mt-2"
                        value={totalPrice}
                        max={50}
                    ></progress>
                </div>
            )}

            <div className="divider my-3"></div>

            <div className="flex justify-between items-center">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl text-primary">
                    ${grandTotal.toFixed(2)}
                </span>
            </div>

            <Link href="/checkout" className="btn btn-primary w-full mt-6">
                Proceed to Checkout
            </Link>
        </div>
    );
};

export default CartSummary;