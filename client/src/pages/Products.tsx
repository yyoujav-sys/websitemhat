// Design: Dark Luxury Antiquarian
// Products page: search + category filter + paginated grid

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/lib/productsData";

const ITEMS_PER_PAGE = 24;

export default function Products() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ทั้งหมด");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.code.toLowerCase().includes(search.toLowerCase()) ||
        p.monk.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === "ทั้งหมด" || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearch = (val: string) => {
    setSearch(val);
    setCurrentPage(1);
  };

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
            เช่าวัตถุมงคล
          </h1>
          <p className="text-[#f0e8d8]/60 text-sm max-w-2xl mb-8"
            style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
            หลวงปู่โต๊ะ วัดประดู่ฉิมพลี และพระเลื่องชื่ออื่น ๆ ที่เราจัดหามาให้คุณ
            เปี่ยมทั้งคุณภาพ และการันตีว่าเป็นของแท้ 100%
          </p>

          {/* Search */}
          <div className="relative max-w-md mb-6">
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="ค้นหาวัตถุมงคล..."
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
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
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
        {paginated.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#f0e8d8]/40 text-lg" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
              ไม่พบสินค้าที่ค้นหา
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {paginated.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-9 h-9 rounded-sm border border-[#2a2a2a] text-[#f0e8d8]/60 hover:border-[#c9a227] hover:text-[#c9a227] disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm"
            >
              ‹
            </button>
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              let page = i + 1;
              if (totalPages > 7) {
                if (currentPage <= 4) page = i + 1;
                else if (currentPage >= totalPages - 3) page = totalPages - 6 + i;
                else page = currentPage - 3 + i;
              }
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-9 h-9 rounded-sm border text-sm transition-all ${
                    currentPage === page
                      ? "border-[#c9a227] text-[#c9a227] bg-[#c9a227]/10"
                      : "border-[#2a2a2a] text-[#f0e8d8]/60 hover:border-[#c9a227] hover:text-[#c9a227]"
                  }`}
                >
                  {page}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-9 h-9 rounded-sm border border-[#2a2a2a] text-[#f0e8d8]/60 hover:border-[#c9a227] hover:text-[#c9a227] disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm"
            >
              ›
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
