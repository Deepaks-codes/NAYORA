import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

interface ProductImageProps {
  src?: string;
  alt: string;
  productName: string;
  className?: string;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  productName,
  className = 'w-full h-44 object-cover',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`bg-[#EEF2EA] border-b border-[#E5EAE2] flex flex-col items-center justify-center p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-7 h-7 text-[#2F7650] mb-1.5" />
        <span className="text-xs font-semibold text-[#173D2B] line-clamp-2">
          {productName}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
