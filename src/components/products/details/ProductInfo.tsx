"use client";

import { useCart } from '@/context/CartContext';
import { Heart, Minus, Plus, ShoppingCart } from 'lucide-react';
import React, { useState } from 'react';

interface ProductInfoProps {
    product: {
        _id: string;
        name: string;
        price: number;
        originalPrice: number;
        image: string;
        category: string;
        rating: number;
        reviewCount: number;
        stock: number;
        sellerName: string;
        description: string;
    };
};

const ProductInfo = ({product} : ProductInfoProps) => {
    const [quantity, setQuantity] = useState(1);
    const [paymentOption, setPaymentOption] = useState<"cash" | "emi" > ("cash");
    const {addToCart} = useCart();

    const handleAddToCart = () => {
      addToCart({
        _id: product._id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category,
        stock: product.stock,
      })
    }

    const discount = Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
    );

    const handleQuantityChange = (type: "inc" | "dec") => {
        if (type === "inc" && quantity < product.stock) {
            setQuantity((prev) => prev + 1);
        }
        if (type === "dec" && quantity > 1) {
            setQuantity((prev) => prev - 1);
        }
    }
    return (
    <div className="space-y-4">

      {/* Name */}
      <h1 className="text-2xl font-bold">{product.name}</h1>

      {/* Price & Status Row */}
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <div>
          <span className="text-base-content/60">Price: </span>
          <span className="text-primary font-bold text-lg">
            ${product.price}
          </span>
        </div>
        <div>
          <span className="text-base-content/60">Regular Price: </span>
          <span className="line-through text-base-content/50">
            ${product.originalPrice}
          </span>
        </div>
        <div>
          <span className="text-base-content/60">Status: </span>
          {product.stock > 0 ? (
            <span className="text-success font-semibold">In Stock</span>
          ) : (
            <span className="text-error font-semibold">Out of Stock</span>
          )}
        </div>
        <div>
          <span className="text-base-content/60">Brand: </span>
          <span className="font-semibold text-primary">
            {product.sellerName}
          </span>
        </div>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`text-lg ${
                star <= Math.round(product.rating)
                  ? "text-warning"
                  : "text-base-300"
              }`}
            >
              ★
            </span>
          ))}
        </div>
        <span className="text-sm text-base-content/60">
          ({product.reviewCount} reviews)
        </span>
        {discount > 0 && (
          <span className="badge badge-error text-white ml-2">
            -{discount}% OFF
          </span>
        )}
      </div>

      <div className="divider my-2"></div>

      {/* Payment Options */}
      <div>
        <p className="font-semibold mb-3">Payment Options</p>
        <div className="grid grid-cols-2 gap-3">

          {/* Cash Option */}
          <label
            className={`cursor-pointer border-2 rounded-xl p-4 transition-colors ${
              paymentOption === "cash"
                ? "border-primary bg-primary/5"
                : "border-base-300"
            }`}
          >
            <input
              type="radio"
              className="hidden"
              checked={paymentOption === "cash"}
              onChange={() => setPaymentOption("cash")}
            />
            <p className="text-xl font-bold text-primary">${product.price}</p>
            <p className="text-xs text-base-content/60 mt-1">
              Cash Discount Price
            </p>
            <p className="text-xs text-base-content/60">Online / Cash Payment</p>
          </label>

          {/* EMI Option */}
          <label
            className={`cursor-pointer border-2 rounded-xl p-4 transition-colors ${
              paymentOption === "emi"
                ? "border-primary bg-primary/5"
                : "border-base-300"
            }`}
          >
            <input
              type="radio"
              className="hidden"
              checked={paymentOption === "emi"}
              onChange={() => setPaymentOption("emi")}
            />
            <p className="text-xl font-bold">
              ${(product.originalPrice / 12).toFixed(2)}
              <span className="text-sm font-normal">/month</span>
            </p>
            <p className="text-xs text-base-content/60 mt-1">
              Regular Price: ${product.originalPrice}
            </p>
            <p className="text-xs text-base-content/60">
              0% EMI for up to 12 months
            </p>
          </label>

        </div>
      </div>

      {/* Quantity & Buttons */}
      <div className="flex flex-wrap items-center gap-3 mt-2">

        {/* Quantity */}
        <div className="flex items-center border border-base-300 rounded-lg overflow-hidden">
          <button
            onClick={() => handleQuantityChange("dec")}
            className="btn btn-ghost btn-sm px-3 rounded-none"
          >
            <Minus size={14} />
          </button>
          <span className="px-4 font-semibold min-w-10 text-center">
            {quantity}
          </span>
          <button
            onClick={() => handleQuantityChange("inc")}
            className="btn btn-ghost btn-sm px-3 rounded-none"
          >
            <Plus size={14} />
          </button>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="btn btn-primary flex-1 gap-2"
          disabled={product.stock === 0}
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>

        {/* Wishlist */}
        <button className="btn btn-outline btn-square">
          <Heart size={18} />
        </button>

      </div>

      {/* Extra Info */}
      <div className="grid grid-cols-3 gap-3 mt-2">
        <div className="text-center p-3 bg-base-200 rounded-xl">
          <p className="text-xl">🚚</p>
          <p className="text-xs font-medium mt-1">Free Shipping</p>
          <p className="text-xs text-base-content/60">On orders $50+</p>
        </div>
        <div className="text-center p-3 bg-base-200 rounded-xl">
          <p className="text-xl">↩️</p>
          <p className="text-xs font-medium mt-1">Easy Returns</p>
          <p className="text-xs text-base-content/60">30 day policy</p>
        </div>
        <div className="text-center p-3 bg-base-200 rounded-xl">
          <p className="text-xl">🔒</p>
          <p className="text-xs font-medium mt-1">Secure Pay</p>
          <p className="text-xs text-base-content/60">100% protected</p>
        </div>
      </div>

    </div>
    );
};

export default ProductInfo;