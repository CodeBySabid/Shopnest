"use client";

import Image from 'next/image';
import { useState } from 'react';

interface ProductImagesProps {
  image: string;
  name: string;
}

const ProductImages = ({image, name} : ProductImagesProps) => {
  const [selectedImage, setSelectedImage] = useState(image);
  const images = [image];
  return (
    <div className='space-y-4'>
      {/* Main Image */}
      <div className='relative h-80 bg-base-200 rounded-2xl overflow-hidden border border-base-300'>
        <Image
          src={selectedImage}
          alt={name}
          fill
          className="object-contain p-4"
        />
      </div>
      {/* Thumbnail Images */}
      <div>
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelectedImage(img)}
            className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
              selectedImage === img ? "border-primary" : "border-base-300 hover:border-primary/50"
            }`}
          >
            <Image 
              src={img}
              alt={`${name} ${i + 1}`}
              fill 
              className='object-contain p-1'
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductImages;