"use client";

import ProductCard from '@/components/products/ProductCard';
import ProductFilter from '@/components/products/ProductFilter';
import axiosPublic from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import React, { useState } from 'react';

const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Sports",
    "Home & Living",
    "Beauty",
    "Books",
];

const ProductsPage = () => {
    const [search, setSearch] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [page, setPage] = useState(1);

    const { data, isLoading, isError } = useQuery({
        queryKey: ["products", selectedCategory, search, page],
        queryFn: async () => {
            const params = new URLSearchParams();
            if (selectedCategory !== "All") {
                params.append("category", selectedCategory);
            }
            if (search) params.append("search", search);
            params.append("page", page.toString());
            params.append("limit", "8");

            const res = await axiosPublic.get(`/api/products?${params}`);
            return res.data;
        }
    })

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setSearch(searchInput)
    }

    return (
        <div className="container mx-auto px-4 py-8">

            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold">Our Products</h1>
                <p className="text-base-content/60 mt-2">
                    Discover our wide range of products
                </p>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder='Search Products...'
                    className='input input-bordered flex-1 outline-none focus:border-green-400 rounded-r-none'
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                />
                <button type='submit' className="btn btn-primary gap-2 rounded-l-none">
                    <Search size={18} />
                    Search
                </button>
            </form>

            {/* Filter Sidebar */}
            <ProductFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={(cat) => {
                    setSelectedCategory(cat);
                    setPage(1);
                }} />

            {/* Products Grid */}
            <div className="flex-1">
                {
                    isLoading ? (
                        // Loading Skeleton
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className='card bg-base-200 animate-pulse'>
                                    <div className='h-48 bg-base-300 rounded-t-2xl'>
                                        <div className='card-body gap-3'>
                                            <div className="h-4 bg-base-300 rounded w-3/4"></div>
                                            <div className="h-4 bg-base-300 rounded w-1/2"></div>
                                            <div className="h-8 bg-base-300 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : isError ? (
                        <div className='alert alert-error'>
                            <span>Failed to load products. Please try again.</span>
                        </div>
                    ) : data?.data?.length === 0 ? (
                        <div className='text-center py-20'>
                            <p className='text-5xl mb-4'>🔍</p>
                            <h3 className='text-xl font-semibold'>No products found</h3>
                            <p className='text-base-content/60 mt-2'>Try a different search or category</p>
                        </div>
                    ) : (
                        <>
                            {/* Result count */}
                            <p className="text-base-content/60 mb-4">
                                Showing {data?.data?.length} of {data?.pagination?.total} products
                            </p>

                            {/* Products */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {data?.data?.map((product: {
                                    _id: string;
                                    name: string;
                                    price: number;
                                    originalPrice: number;
                                    image: string;
                                    category: string;
                                    rating: number;
                                    reviewCount: number;
                                    stock: number;
                                }) => (
                                    <ProductCard key={product._id} />
                                ))}
                            </div>

                            {/* Pagination */}
                            {data?.pagination?.pages > 1 && (
                                <div className='flex justify-center mt-10'>
                                    <div className='join'>
                                        {[...Array(data.pagination.pages)].map((_, i) => (
                                            <button
                                                key={1}
                                                onClick={() => setPage(i + 1)}
                                                className={`join-item btn btn-sm ${page === i + 1 ? "btn-primary" : ""}`}
                                            >
                                                {i + 1}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )
                }
            </div>
        </div >
    );
};

export default ProductsPage;