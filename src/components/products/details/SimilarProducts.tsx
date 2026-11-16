"use client";

import axiosPublic from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface SimilarProductsProps {
    category: string;
    currentProductId: string;
}

const SimilarProducts = ({ category, currentProductId }: SimilarProductsProps) => {
    const { data, isLoading } = useQuery({
        queryKey: ["similar-products", category],
        queryFn: async () => {
            const res = await axiosPublic.get(`/api/products?category=${category}&limit=4`);
            return res.data.data;
        }
    })

    // Current product exclusion
    const similarProducts  = data?.filter((p: { _id: string }) => p._id !== currentProductId);

    if (isLoading) {
        return (
            <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                    <div
                        key={i}
                        className="flex gap-3 animate-pulse"
                    >
                        <div className="w-16 h-16 bg-base-200 rounded-lg shrink-0"></div>
                        <div className="flex-1 space-y-2">
                            <div className="h-3 bg-base-200 rounded w-full"></div>
                            <div className="h-3 bg-base-200 rounded w-1/2"></div>
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    if (!similarProducts ?.length) {
        return null;
    }

    return (
        <div>
            <h3 className="font-bold text-lg mb-4 text-primary">Similar Product</h3>
            <div className="space-y-3">
                {similarProducts.slice(0, 4).map((product: {
                    _id: string;
                    name: string;
                    price: number;
                    originalPrice: number;
                    image: string;
                }) => (
                    <Link
                        key={product._id}
                        href={`/products/${product._id}`}
                        className="flex gap-3 group hover:bg-base-200 p-2 rounded-lg transition-colors"
                    >
                        {/* Thumbnail */}
                        <div className="relative w-16 h-16 bg-base-200 rounded-lg overflow-hidden shrink-0">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-contain p-1"
                            />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors">
                                {product.name}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-primary font-bold text-sm">
                                    ${product.price}
                                </span>
                                {product.originalPrice > product.price && (
                                    <span className="text-xs text-base-content/50 line-through">
                                        ${product.originalPrice}
                                    </span>
                                )}
                            </div>
                            <button className="btn btn-outline btn-xs mt-1">
                                Add to Compare
                            </button>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default SimilarProducts;