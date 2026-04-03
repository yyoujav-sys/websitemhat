// Design: Dark Luxury Antiquarian
// Product card: gold border hover glow, product code in monospace, image top

import { Link } from "wouter";
import type { Product, OtherProduct } from "@/lib/productsData";

interface ProductCardProps {
  product: Product | OtherProduct;
  isOther?: boolean;
}

export default function ProductCard({ product, isOther = false }: ProductCardProps) {
  const href = isOther ? `/products/others/${product.id}` : `/products/${product.id}`;

  return (
    <Link href={href}>
      <div className="product-card rounded-sm overflow-hidden bg-[#111] group cursor-pointer h-full">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-[#0d0d0d]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          {/* New badge */}
          {product.isNew && (
            <div className="absolute top-2 left-2 bg-[#c9a227] text-[#0a0a0a] text-[10px] font-bold px-2 py-0.5 rounded-sm"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              NEW
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3">
          {/* Product code */}
          <p className="text-[#c9a227]/70 text-[11px] mb-1"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {product.code}
          </p>
          {/* Name */}
          <p className="text-[#f0e8d8]/90 text-xs leading-snug line-clamp-2"
            style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
            {product.name}
          </p>
        </div>
      </div>
    </Link>
  );
}
