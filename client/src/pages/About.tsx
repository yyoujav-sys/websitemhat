// Design: Dark Luxury Antiquarian
// About page: hero, why us, certificate section, YouTube section

import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ABOUT_HERO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663509651395/W64w6MDezP2w38XpKC6L2t/about-hero-ZY2hqNxBNYga8y6ZUQnATo.webp";
const CERT_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663509651395/W64w6MDezP2w38XpKC6L2t/certificate-hero-iT8CGWpaSWBngwxnnwtZXs.webp";

const WHY_US = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: "แฟนพันธ์แท้ หลวงปู่โต๊ะ",
    desc: "หากใครติดตามเราเป็นเวลานาน จะทราบได้ว่า เอ็ม หัตถ์เทพ ถือเป็นที่สุดของแฟนพันธุ์แท้ หลวงปู่โต๊ะ เรียกได้ว่า ที่สุดของเมืองไทย หาจับตัวได้ยาก อยากรู้ว่าจริงแค่ไหน ต้องลองพิสูจน์",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "บัตรรับรองพระแท้",
    desc: "เราได้จัดทำบัตรรับรองพระแท้ เพื่อยืนยันแก่ลูกค้าของเราว่าจะได้เช่าพระที่ถูกใจ และของแท้แน่นอน สามารถตรวจรายละเอียดได้ ง่าย สะดวก รวดเร็ว",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
      </svg>
    ),
    title: "มีหน้าร้าน ชัดเจน",
    desc: "สามารถเข้ามาเยี่ยมชมเราได้ที่ ร้านของเอ็ม หัตถ์เทพ โครงการ เดอะ บริติช สาทร-กัลปพฤกษ์ หรือ ทำความรู้จักเราได้ที่ช่องทางต่างๆ ก่อนเข้ามาพูดคุยกันได้",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${ABOUT_HERO})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/30 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 to-transparent" />

        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4 max-w-[1280px]">
            <div className="max-w-xl">
              <p className="text-[#c9a227] text-sm font-medium mb-3 tracking-widest uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                เกี่ยวกับเรา
              </p>
              <h1
                className="text-[#f0e8d8] text-4xl md:text-5xl font-bold leading-tight mb-4"
                style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
              >
                เซียนพระ ผู้คร่ำหวอดในวงการกว่า 15 ปี
              </h1>
              <p className="text-[#f0e8d8]/70 text-base leading-relaxed"
                style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                เลื่องชื่อจากหลวงปู่โต๊ะ วัดประดู่ฉิมพลี<br />
                โด่งดังจากรีวิวพระเครื่องในช่องยูทูป <strong className="text-[#c9a227]">เอ็ม หัตถ์เทพ</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4 max-w-[1280px]">
          <div className="mb-12">
            <h2
              className="text-[#f0e8d8] text-3xl font-bold section-title mb-3"
              style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
            >
              ทำไมต้องเรา?
            </h2>
            <p className="text-[#f0e8d8]/50 text-sm mt-4"
              style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
              สร้างประสบการณ์ที่ดีกับการเช่าพระ
            </p>
            <p className="text-[#f0e8d8]/60 text-sm mt-2 max-w-xl"
              style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
              เราเป็นผู้เชี่ยวชาญ ด้านพระเครื่อง ทำธุรกิจมานาน มีความน่าเชื่อถือ
              และได้รับการการันตี ความไว้วางใจจากลูกค้ามากมาย และผู้ใหญ่ในวงการ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_US.map((item) => (
              <div
                key={item.title}
                className="bg-[#111] border border-[#1e1e1e] rounded-sm p-6 hover:border-[#c9a227]/30 transition-all duration-200"
              >
                <div className="text-[#c9a227] mb-4">{item.icon}</div>
                <h3
                  className="text-[#f0e8d8] text-lg font-semibold mb-3"
                  style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-[#f0e8d8]/60 text-sm leading-relaxed"
                  style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Section */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: `url(${CERT_BG})` }}
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/80" />
        <div className="relative z-10 container mx-auto px-4 max-w-[1280px]">
          <div className="max-w-2xl">
            <h2
              className="text-[#f0e8d8] text-3xl font-bold section-title mb-6"
              style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
            >
              บัตรรับรองพระเครื่อง
            </h2>
            <blockquote className="border-l-2 border-[#c9a227] pl-6 text-[#f0e8d8]/70 text-base italic leading-relaxed"
              style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
              "ใครเข้าวงการพระแล้วไม่โดนพระเก๊ ผมคิดว่า เขาอาจจะยังเข้าไม่ถึง"
              แต่ทำไมเราต้องโดนหลอก ถ้าหากเราเลือกได้ ผมจึงออกบัตรรับรองพระ
              เพื่อเป็นเครื่องมือยืนยันว่าคุณจะไม่โดนหลอกอีกต่อไป"
            </blockquote>
            <div className="mt-8 flex gap-4 flex-wrap">
              <Link href="/certified-amulets">
                <button
                  className="btn-gold px-6 py-2.5 rounded-sm text-sm font-semibold"
                  style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                >
                  ตรวจสอบพระเครื่องของคุณ
                </button>
              </Link>
              <Link href="/products">
                <button
                  className="px-6 py-2.5 rounded-sm text-sm font-semibold border border-[#c9a227] text-[#c9a227] hover:bg-[#c9a227]/10 transition-colors"
                  style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                >
                  เริ่มเช่าวัตถุมงคลกับเรา
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Selection */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4 max-w-[1280px]">
          <div className="text-center max-w-2xl mx-auto">
            <h2
              className="text-[#f0e8d8] text-3xl font-bold mb-4"
              style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
            >
              เราใส่ใจ คัดสรร
            </h2>
            <p className="text-[#c9a227] text-sm mb-4"
              style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
              เลือกพระดีๆ ส่งมอบให้คุณ
            </p>
            <p className="text-[#f0e8d8]/60 text-sm leading-relaxed"
              style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
              ยินดีให้คำปรึกษา เช่า ซื้อ พระเครื่อง พระบูชา วัตถุมงคล ยอดนิยม โด่งดัง หลากหลายในประเทศไทย
              พระเครื่องสายหลวงปู่โต๊ะ วัดประดู่ฉิมพลี ทุกรุ่น พร้อมบัตรรับรองพระเครื่องแท้ ที่เป็นเอกลักษณ์
            </p>
            <p className="text-[#f0e8d8]/40 text-sm mt-4"
              style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
              เฟ้นหาพระที่ถูกใจ — เลือกพระที่ใช่ ตรงใจคุณ
            </p>
          </div>
        </div>
      </section>

      {/* YouTube Section */}
      <section
        className="relative py-20 overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1a0a0a 0%, #0a0a0a 50%, #0d0808 100%)",
        }}
      >
        <div className="container mx-auto px-4 max-w-[1280px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* YouTube Channel Logo */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-48 h-48 rounded-full border-4 border-[#c9a227]/40 overflow-hidden bg-[#1a1a1a] flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-[#c9a227] text-4xl font-bold mb-1"
                      style={{ fontFamily: "'Playfair Display', serif" }}>
                      M
                    </div>
                    <div className="text-[#f0e8d8] text-xs font-bold tracking-widest"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      HATHTHEP
                    </div>
                    <div className="text-[#f0e8d8]/50 text-[10px] mt-0.5"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      CHANNEL
                    </div>
                  </div>
                </div>
                {/* Play button overlay */}
                <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                  <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 ml-0.5">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Text */}
            <div>
              <h2
                className="text-[#f0e8d8] text-3xl font-bold mb-4"
                style={{ fontFamily: "'Playfair Display', 'Noto Serif Thai', serif" }}
              >
                รู้จักเรามากขึ้น
              </h2>
              <p className="text-[#f0e8d8]/60 text-sm leading-relaxed mb-6"
                style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}>
                ติดตามไลฟ์สไตล์สนุก ๆ ผ่านช่องทางยูทูป เพื่อรับชมความบันเทิง และความรู้เกี่ยวกับพระเครื่อง
                ได้ทั้งสาระ ความรู้ ความฮา รวมอยู่ที่เดียว ยูทูปแชนแนล ช่องเอ็ม หัตถ์เทพ การันตีคุณภาพ
              </p>
              <a
                href="https://www.youtube.com/@mhaththep"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button
                  className="btn-gold px-6 py-2.5 rounded-sm text-sm font-semibold"
                  style={{ fontFamily: "'Noto Sans Thai', sans-serif" }}
                >
                  เข้าชมวิดิโอ
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
