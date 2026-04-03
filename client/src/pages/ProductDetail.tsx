// Design: Dark Luxury Antiquarian
// Product detail: image gallery + details table + CTA button

import { useParams, Link } from "wouter";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PRODUCTS } from "@/lib/productsData";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id || p.code === id);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0a0a0a]">
        <Navbar />
        <div className="pt-24 flex flex-col items-center justify-center min-h-[60vh]">
          <p className="text-[#f0e8d8]/40 text-xl mb-4" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
            ไม่พบสินค้าที่ต้องการ
          </p>
          <Link href="/products">
            <button className="btn-gold px-6 py-2.5 rounded-sm text-sm font-semibold"
              style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
              กลับไปหน้าสินค้า
            </button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Mock multiple images (same image for demo)
  const images = [product.image, product.image, product.image];

  const details = [
    { label: "เกจิพระ", value: product.monk },
    { label: "วัด", value: product.temple },
    { label: "พิมพ์", value: product.type },
    { label: "เนื้อ", value: product.material },
    { label: "จังหวัด", value: product.province },
    ...(product.year ? [{ label: "ปี", value: `พ.ศ. ${product.year}` }] : []),
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-[1280px]">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-[#f0e8d8]/40 mb-8"
            style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
            <Link href="/">
              <span className="hover:text-[#c9a227] transition-colors cursor-pointer">หน้าแรก</span>
            </Link>
            <span>/</span>
            <Link href="/products">
              <span className="hover:text-[#c9a227] transition-colors cursor-pointer">เช่าวัตถุมงคล</span>
            </Link>
            <span>/</span>
            <span className="text-[#c9a227]">{product.code}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div>
              {/* Main Image */}
              <div className="aspect-square rounded-sm overflow-hidden bg-[#111] border border-[#2a2a2a] mb-3">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Thumbnails */}
              <div className="flex gap-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-sm overflow-hidden border-2 transition-all ${
                      selectedImage === i
                        ? "border-[#c9a227]"
                        : "border-[#2a2a2a] hover:border-[#c9a227]/50"
                    }`}
                  >
                    <img src={img} alt={`view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              {/* Code badge + Share */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className="bg-[#c9a227]/10 border border-[#c9a227]/30 text-[#c9a227] text-xs px-3 py-1 rounded-sm"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {product.code}
                </span>
                <button
                  className="text-[#f0e8d8]/40 hover:text-[#c9a227] transition-colors flex items-center gap-1.5 text-xs"
                  style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({ title: product.name, url: window.location.href });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                    }
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  แชร์
                </button>
              </div>

              {/* Name */}
              <h1
                className="text-[#f0e8d8] text-2xl font-bold leading-snug mb-6"
                style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
              >
                {product.name}
              </h1>

              {/* Gold divider */}
              <div className="gold-divider mb-6" />

              {/* Details Table */}
              <div className="space-y-3 mb-8">
                {details.map(({ label, value }) => (
                  <div key={label} className="flex gap-4">
                    <span
                      className="text-[#c9a227]/70 text-sm w-24 shrink-0"
                      style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                    >
                      {label}
                    </span>
                    <span
                      className="text-[#f0e8d8]/80 text-sm"
                      style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <a
                href={product.lineUrl || "https://line.me/ti/p/mhaththep"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button
                  className="w-full btn-gold py-3.5 rounded-sm text-base font-semibold"
                  style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                >
                  สนใจคลิกเลย
                </button>
              </a>

              {/* Trust badges */}
              <div className="mt-6 flex items-center gap-4 text-xs text-[#f0e8d8]/40"
                style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                <div className="flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-[#c9a227]/60">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  ของแท้ 100%
                </div>
                <div className="flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-[#c9a227]/60">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  พร้อมบัตรรับรอง
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
