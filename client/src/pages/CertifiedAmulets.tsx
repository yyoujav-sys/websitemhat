// Design: Dark Luxury Antiquarian
// Certificate page: hero image + search by certificate number

import { useState } from "react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CERT_HERO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663509651395/W64w6MDezP2w38XpKC6L2t/certificate-hero-iT8CGWpaSWBngwxnnwtZXs.webp";

// Mock certificate data
const CERTIFICATES: Record<string, {
  name: string;
  monk: string;
  temple: string;
  material: string;
  year: string;
  province: string;
}> = {
  "25297": {
    name: "พระปิดตา มหาเสน่ห์ เนื้อเกสร ปี 2518",
    monk: "หลวงปู่โต๊ะ",
    temple: "วัดประดู่ฉิมพลี",
    material: "เนื้อเกสร",
    year: "2518",
    province: "กรุงเทพมหานคร",
  },
  "25284": {
    name: "พระรูปเหมือนใบโพธิ์ รุ่น อริยทรัพย์ เนื้อทองคำ (พิมพ์เล็ก) ปี 2536",
    monk: "หลวงปู่โต๊ะ",
    temple: "วัดประดู่ฉิมพลี",
    material: "เนื้อทองคำ",
    year: "2536",
    province: "กรุงเทพมหานคร",
  },
};

export default function CertifiedAmulets() {
  const [certNumber, setCertNumber] = useState("");
  const [result, setResult] = useState<typeof CERTIFICATES[string] | null | "not_found">(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    const num = certNumber.trim();
    if (!num) return;
    setSearched(true);
    const cert = CERTIFICATES[num];
    setResult(cert || "not_found");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${CERT_HERO})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/50 via-[#0a0a0a]/30 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/70 to-transparent" />

        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4 max-w-[1280px]">
            <div className="max-w-xl">
              <h1
                className="text-[#f0e8d8] text-3xl md:text-4xl font-bold leading-tight mb-4"
                style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
              >
                ตรวจสอบบัตรรับรองพระเครื่อง
              </h1>
              <p className="text-[#f0e8d8]/70 text-sm leading-relaxed"
                style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                หลวงปู่โต๊ะ วัดประดู่ฉิมพลี และพระเลื่องชื่ออื่น ๆ ที่เราจัดหามาให้คุณ
                เปี่ยมทั้งคุณภาพ และการันตีว่าเป็นของแท้ 100%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <main className="container mx-auto px-4 max-w-[1280px] py-16">
        <div className="max-w-lg mx-auto">
          <p className="text-[#f0e8d8]/60 text-sm text-center mb-6"
            style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
            กรุณากรอกรหัสจากบัตรรับรองพระเครื่องและกดปุ่มตรวจสอบเพื่อเริ่มดำเนินการ
          </p>

          {/* Input */}
          <div className="flex items-center gap-0 mb-6">
            <div className="bg-[#111] border border-r-0 border-[#2a2a2a] rounded-l-sm px-4 py-3 text-[#c9a227] text-sm"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              mht-
            </div>
            <input
              type="number"
              value={certNumber}
              onChange={(e) => setCertNumber(e.target.value)}
              placeholder="12345"
              className="flex-1 bg-[#111] border border-[#2a2a2a] text-[#f0e8d8] placeholder-[#444] py-3 px-3 text-sm focus:outline-none focus:border-[#c9a227] transition-colors"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button
              className="bg-[#111] border border-l-0 border-[#2a2a2a] rounded-r-sm px-3 py-3 text-[#555] hover:text-[#c9a227] transition-colors"
              onClick={handleSearch}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="w-full btn-gold py-3.5 rounded-sm text-base font-semibold"
            style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
          >
            ตรวจสอบ
          </button>

          {/* Result */}
          {searched && (
            <div className="mt-8">
              {result === "not_found" ? (
                <div className="bg-[#111] border border-[#2a2a2a] rounded-sm p-6 text-center">
                  <div className="w-12 h-12 rounded-full border border-red-500/30 flex items-center justify-center mx-auto mb-3">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-6 h-6 text-red-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <p className="text-[#f0e8d8]/60 text-sm" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                    ไม่พบรหัสบัตรรับรอง MHT-{certNumber}
                  </p>
                  <p className="text-[#f0e8d8]/40 text-xs mt-1" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                    กรุณาตรวจสอบรหัสอีกครั้ง
                  </p>
                </div>
              ) : result ? (
                <div className="bg-[#111] border border-[#c9a227]/30 rounded-sm p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full border border-[#c9a227]/40 flex items-center justify-center bg-[#c9a227]/10">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5 text-[#c9a227]">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[#c9a227] text-sm font-semibold" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                        ยืนยันแล้ว — ของแท้ 100%
                      </p>
                      <p className="text-[#f0e8d8]/40 text-xs" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        MHT-{certNumber}
                      </p>
                    </div>
                  </div>
                  <div className="gold-divider mb-4" />
                  <div className="space-y-2">
                    {[
                      { label: "ชื่อพระ", value: result.name },
                      { label: "เกจิพระ", value: result.monk },
                      { label: "วัด", value: result.temple },
                      { label: "เนื้อ", value: result.material },
                      { label: "ปี", value: `พ.ศ. ${result.year}` },
                      { label: "จังหวัด", value: result.province },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex gap-4">
                        <span className="text-[#c9a227]/60 text-sm w-24 shrink-0"
                          style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                          {label}
                        </span>
                        <span className="text-[#f0e8d8]/80 text-sm"
                          style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                          {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* CTA section */}
        <div className="mt-20 text-center">
          <div className="gold-divider max-w-xs mx-auto mb-8" />
          <p className="text-[#f0e8d8]/50 text-sm mb-6" style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
            สนใจเช่าวัตถุมงคลพร้อมบัตรรับรอง?
          </p>
          <Link href="/products">
            <button
              className="btn-gold px-8 py-3 rounded-sm text-sm font-semibold"
              style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
            >
              เริ่มเช่าวัตถุมงคลกับเรา
            </button>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
