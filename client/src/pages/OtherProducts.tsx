// Design: Dark Luxury Antiquarian
// Other Products page: กำไล กล้อง หนังสือ เสื้อยืด สร้อย อุปกรณ์

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { OTHER_PRODUCTS, OTHER_CATEGORIES } from "@/lib/productsData";

export default function OtherProducts() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ทั้งหมด");

  const filtered = useMemo(() => {
    return OTHER_PRODUCTS.filter((p) => {
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.code.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === "ทั้งหมด" || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      {/* Page Header */}
      <div className="pt-24 pb-10 bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a]">
        <div className="container mx-auto px-4 max-w-[1280px]">
          <h1
            className="text-[#f0e8d8] text-3xl font-bold mb-3"
            style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
          >
            สินค้าอื่นๆ
          </h1>
          <p className="text-[#f0e8d8]/60 text-sm max-w-2xl mb-8"
            style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
            กำไล กล้อง หนังสือ เสื้อยืด สร้อย และอุปกรณ์เกี่ยวกับพระเครื่องต่างๆ
          </p>

          {/* Search */}
          <div className="relative max-w-md mb-6">
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
              placeholder="ค้นหาสินค้า..."
              className="w-full bg-[#111] border border-[#2a2a2a] text-[#f0e8d8] placeholder-[#555] rounded-sm px-4 py-2.5 pr-10 text-sm focus:outline-none focus:border-[#c9a227] transition-colors"
              style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
            />
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {OTHER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`category-pill px-3 py-1.5 rounded-sm text-xs transition-all ${
                  activeCategory === cat ? "active" : ""
                }`}
                style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <main className="container mx-auto px-4 max-w-[1280px] pb-16">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#f0e8d8]/40 text-lg" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
              ไม่พบสินค้าที่ค้นหา
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} isOther />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
