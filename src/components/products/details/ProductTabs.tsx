"use client";

import React, { useState } from 'react';

interface ProductTabsProps {
    description: string;
    reviewCount: number;
}

const ProductTabs = ({ description, reviewCount }: ProductTabsProps) => {
    const [activeTab, setActiveTab] = useState("specification");

    const tabs = [
        { id: "specification", label: "Specification" },
        { id: "description", label: "Description" },
        { id: "questions", label: `Questions (0)` },
        { id: "reviews", label: `Reviews (${reviewCount})` },
    ]
    return (
        <div className="mt-10">

            {/* Tab Buttons */}
            <div className="flex border-b border-base-300 overflow-x-auto">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab.id
                                ? "border-b-2 border-primary text-primary"
                                : "text-base-content/60 hover:text-base-content"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="py-6">

                {/* Specification Tab */}
                {activeTab === "specification" && (
                    <div>
                        <h3 className="text-lg font-bold mb-4">Specification</h3>
                        <div className="overflow-x-auto">
                            <table className="table table-zebra w-full">
                                <tbody>
                                    <tr>
                                        <td className="font-medium w-48 text-primary">
                                            Main Features
                                        </td>
                                        <td></td>
                                    </tr>
                                    <tr>
                                        <td className="text-base-content/60">Category</td>
                                        <td>General</td>
                                    </tr>
                                    <tr>
                                        <td className="text-base-content/60">Availability</td>
                                        <td className="text-success">In Stock</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Description Tab */}
                {activeTab === "description" && (
                    <div className="prose max-w-none">
                        <p className="text-base-content/70 leading-relaxed">
                            {description}
                        </p>
                    </div>
                )}

                {/* Questions Tab */}
                {activeTab === "questions" && (
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold">Questions (0)</h3>
                            <button className="btn btn-outline btn-sm">Ask Question</button>
                        </div>
                        <div className="text-center py-12 text-base-content/40">
                            <p className="text-4xl mb-3">💬</p>
                            <p>There are no questions asked yet.</p>
                            <p className="text-sm">Be the first one to ask a question.</p>
                        </div>
                    </div>
                )}

                {/* Reviews Tab */}
                {activeTab === "reviews" && (
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold">Reviews ({reviewCount})</h3>
                            <button className="btn btn-outline btn-sm">Write a Review</button>
                        </div>
                        <div className="text-center py-12 text-base-content/40">
                            <p className="text-4xl mb-3">⭐</p>
                            <p>This product has no reviews yet.</p>
                            <p className="text-sm">Be the first one to write a review.</p>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default ProductTabs;