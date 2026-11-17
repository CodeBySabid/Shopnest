"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Heart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

interface Product {
  _id: string;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  stock: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      stock: product.stock,
    });
    toast.success("Added to cart");
  }

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 group relative">

      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute top-3 left-3 z-10">
          <span className="badge badge-error text-white font-semibold">
            -{discount}%
          </span>
        </div>
      )}

      {/* Wishlist Button */}
      <button className="absolute top-3 right-3 z-10 btn btn-circle btn-sm btn-ghost bg-base-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Heart size={16} />
      </button>

      {/* Product Image */}
      <Link href={`/products/${product._id}`}>
        <figure className="relative h-48 bg-base-200 overflow-hidden rounded-t-md">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </figure>
      </Link>

      <div className="card-body p-4">
        {/* Category */}
        <span className="badge badge-ghost badge-sm">{product.category}</span>

        {/* Name */}
        <Link href={`/products/${product._id}`}>
          <h3 className="font-semibold text-sm mt-1 hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-1">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`text-sm ${star <= Math.round(product.rating)
                    ? "text-warning"
                    : "text-base-300"
                  }`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-base-content/60">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-lg font-bold text-primary">
            ${product.price}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-base-content/50 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* Stock */}
        {product.stock < 10 && (
          <p className="text-xs text-error">Only {product.stock} left!</p>
        )}

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="btn btn-primary btn-sm mt-2 gap-2 w-full">
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}