"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import axiosPublic from "@/lib/axios";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductImages from "@/components/products/details/ProductImages";
import ProductInfo from "@/components/products/details/ProductInfo";
import ProductTabs from "@/components/products/details/ProductTabs";
import SimilarProducts from "@/components/products/details/SimilarProducts";

export default function ProductDetailsPage() {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await axiosPublic.get(`/api/products/${id}`);
      return res.data.data;
    },
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-pulse">
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-80 bg-base-200 rounded-2xl"></div>
            <div className="space-y-4">
              <div className="h-8 bg-base-200 rounded w-3/4"></div>
              <div className="h-4 bg-base-200 rounded w-1/2"></div>
              <div className="h-24 bg-base-200 rounded"></div>
              <div className="h-12 bg-base-200 rounded"></div>
            </div>
          </div>
          <div className="h-80 bg-base-200 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h3 className="text-xl font-semibold">Product not found</h3>
        <Link href="/products" className="btn btn-primary mt-4">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">

      {/* Back Button */}
      <Link href="/products" className="btn btn-ghost btn-sm gap-2 mb-6">
        <ArrowLeft size={16} />
        Back to Products
      </Link>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left + Middle (2 columns) */}
        <div className="lg:col-span-2 space-y-8">

          {/* Product Image + Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProductImages image={data.image} name={data.name} />
            <ProductInfo product={data} />
          </div>

          {/* Tabs */}
          <ProductTabs
            description={data.description}
            reviewCount={data.reviewCount}
          />

        </div>

        {/* Right - Similar Products */}
        <div className="lg:col-span-1">
          <div className="card bg-base-100 shadow-md p-4 sticky top-20">
            <SimilarProducts
              category={data.category}
              currentProductId={data._id}
            />
          </div>
        </div>

      </div>
    </div>
  );
}