// Design: Dark Luxury Antiquarian
// Home page: Hero banner → Featured → New Arrivals → Hot Deals → Promotions

import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/productsData";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663509651395/W64w6MDezP2w38XpKC6L2t/hero-bg-QpeWuavPNERL3FVie3bTu7.webp";

const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);
const newProducts = PRODUCTS.filter((p) => p.isNew);
const hotDeals = PRODUCTS.filter((p) => p.isHotDeal);
const promotions = PRODUCTS.filter((p) => p.isPromotion);

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-8">
      <h2
        className="text-[#f0e8d8] text-2xl font-bold section-title"
        style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
      >
        {title}
      </h2>
    </div>
  );
}

function ProductGrid({ products }: { products: typeof PRODUCTS }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/40 via-[#0a0a0a]/20 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 to-transparent" />

        {/* Hero content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4 max-w-[1280px]">
            <div className="max-w-lg">
              <p className="text-[#c9a227] text-sm font-medium mb-3 tracking-widest uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                เซียนพระ ผู้คร่ำหวอดในวงการกว่า 15 ปี
              </p>
              <h1
                className="text-[#f0e8d8] text-4xl md:text-5xl font-bold leading-tight mb-4"
                style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
              >
                เอ็ม หัตถ์เทพ
              </h1>
              <p className="text-[#f0e8d8]/70 text-base mb-6 leading-relaxed"
                style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                เลื่องชื่อจากหลวงปู่โต๊ะ วัดประดู่ฉิมพลี<br />
                วัตถุมงคลแท้ 100% พร้อมบัตรรับรอง
              </p>
              <div className="flex gap-3 flex-wrap">
                <Link href="/products">
                  <button
                    className="btn-gold px-6 py-2.5 rounded-sm text-sm font-semibold"
                    style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                  >
                    เช่าวัตถุมงคล
                  </button>
                </Link>
                <Link href="/certified-amulets">
                  <button
                    className="px-6 py-2.5 rounded-sm text-sm font-semibold border border-[#c9a227] text-[#c9a227] hover:bg-[#c9a227]/10 transition-colors"
                    style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                  >
                    ตรวจสอบบัตรรับรอง
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 max-w-[1280px] py-12 space-y-16">
        {/* Featured Products */}
        {featuredProducts.length > 0 && (
          <section>
            <SectionHeader title="พระเด่นประจำร้าน" />
            <ProductGrid products={featuredProducts} />
          </section>
        )}

        {/* Gold divider */}
        <div className="gold-divider" />

        {/* New Arrivals */}
        {newProducts.length > 0 && (
          <section>
            <SectionHeader title="พระมาใหม่ประจำสัปดาห์" />
            <ProductGrid products={newProducts} />
          </section>
        )}

        {/* Gold divider */}
        <div className="gold-divider" />

        {/* Hot Deals */}
        {hotDeals.length > 0 && (
          <section>
            <SectionHeader title="โปรแรง" />
            <ProductGrid products={hotDeals} />
          </section>
        )}

        {/* Gold divider */}
        {promotions.length > 0 && <div className="gold-divider" />}

        {/* Promotions */}
        {promotions.length > 0 && (
          <section>
            <SectionHeader title="โปรโมชั่นประจำเดือน" />
            <ProductGrid products={promotions} />
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
