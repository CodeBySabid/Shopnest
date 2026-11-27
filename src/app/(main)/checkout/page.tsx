"use client";


import { useCart } from "@/context/CartContext";
import axiosPublic from "@/lib/axios";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";


type CheckoutFormData = {
    phone: string;
    shippingAddress: string;
}

export default function CheckoutPage() {
    const { data: session } = useSession();
    const { cartItems, totalPrice } = useCart();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CheckoutFormData>();

    const shipping = totalPrice >= 50 ? 0 : 5;
    const grandTotal = totalPrice + shipping;

    const onSubmit = async (data: CheckoutFormData) => {
        setLoading(true);
        setError(null);

        try {
            const res = await axiosPublic.post("/api/orders/checkout", {
                items: cartItems.map((i) => ({ _id: i._id, quantity: i.quantity })),
                email: session?.user?.email,
                phone: data.phone,
                shipppingAddress: data.shippingAddress,
            });
            window.location.href = res.data.url;
        } catch (err: unknown) {
            const axiosErr = err as { response?: { data?: { message?: string } } };
            setError(axiosErr.response?.data?.message || "Something went wrong");
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold">Your cart is empty</h2>
                <Link href="/products" className="btn btn-primary mt-6">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>

            <div className="lg:col-span-2">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="card bg-base-100 shadow-md p-6 space-y-4"
                >
                    <h2 className="text-xl font-bold">Shipping Details</h2>

                    {error && (
                        <div className="alert alert-error">
                            <span>{error}</span>
                        </div>
                    )}

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-medium">Email</span>
                        </label>
                        <input
                            type="email"
                            value={session?.user?.email || ""}
                            readOnly
                            className="input input-bordered w-full bg-base-200"
                        />
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-medium">Phone Number</span>
                        </label>
                        <input
                            type="tel"
                            placeholder="+880 1234 567890"
                            className={`input input-bordered w-full ${errors.phone ? "input-error" : ""}`}
                            {...register("phone", { required: "Phone number is required" })}
                        />
                        {errors.phone && (
                            <span className="text-error text-xs mt-1">{errors.phone.message}</span>
                        )}
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-medium">Shipping Address</span>
                        </label>
                        <textarea
                            rows={3}
                            placeholder="House, road, area, city"
                            className={`textarea textarea-bordered w-full ${errors.shippingAddress ? "textarea-error" : ""}`}
                            {...register("shippingAddress", { required: "Address is required" })}
                        />
                        {errors.shippingAddress && (
                            <span className="text-error text-xs mt-1">
                                {errors.shippingAddress.message}
                            </span>
                        )}
                    </div>

                    <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                        {loading ? (
                            <>
                                <span className="loading loading-spinner loading-sm"></span>
                                Redirecting to payment...
                            </>
                        ) : (
                            `Pay $${grandTotal.toFixed(2)}`
                        )}
                    </button>
                </form>
            </div>

            <div className="lg:col-span-1">
                <div className="card bg-base-100 shadow-md p-6 sticky top-20">
                    <h3 className="text-xl font-bold mb-4">Your Order</h3>

                    <div className="space-y-3">
                        {cartItems.map((item) => (
                            <div key={item._id} className="flex gap-3 items-center">
                                <div className="relative w-12 h-12 bg-base-200 rounded-lg overflow-hidden shrink-0">
                                    <Image src={item.image} alt={item.name} fill className="object-contain p-1" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                                    <p className="text-xs text-base-content/60">Qty: {item.quantity}</p>
                                </div>
                                <p className="text-sm font-semibold">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="divider my-3"></div>

                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-base-content/60">Subtotal</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-base-content/60">Shipping</span>
                            <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg pt-2">
                            <span>Total</span>
                            <span className="text-primary">${grandTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}