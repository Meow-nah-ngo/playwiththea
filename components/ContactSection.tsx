"use client";

import { useState } from "react";

const CONTACT_DATA = {
  email: "thitaree.lumsan@gmail.com",
  cvUrl: "/resume.pdf",
  polaroidImage: "/desk-polaroid.png",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/",
      pillClass: "bg-[#f4e1e0]/85 hover:bg-[#f4e1e0]",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/",
      pillClass: "bg-[#e6e2f0]/85 hover:bg-[#e6e2f0]",
    },
  ],
};

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [polaroidErr, setPolaroidErr] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x, y });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_DATA.email}`;
    }
  };

  return (
    <section
      id="contact"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-8 pt-24 pb-16 flex flex-col justify-between min-h-[85vh] overflow-x-clip"
    >
      {/* หัวข้อ Section 03 + ป้ายสถานะ */}
      <div className="flex flex-row items-center justify-between w-full z-20">
        <div className="flex flex-row items-center justify-start gap-3">
          <h1 className="text-foreground font-medium text-7xl">03</h1>
          <div>
            <h2 className="text-primary font-semibold text-2xl">contact</h2>
          </div>
        </div>

        <div className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e5ede2] border border-border shadow-[2px_2px_0px_#dfd6c7]">
          <span className="w-2 h-2 rounded-full bg-[#6b8e63] animate-pulse" />
          <span className="font-mono text-[11px] text-espresso tracking-wider uppercase">
            Open to projects · BKK
          </span>
        </div>
      </div>

      {/* เวทีกลาง: Scrapbook Collage + let's talk */}
      <div className="relative my-auto py-20 sm:py-24 flex flex-col items-center text-center max-w-4xl mx-auto w-full">
        {/* === เลเยอร์พื้นหลัง Scrapbook Collage === */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
        >
          <div className="relative w-[340px] sm:w-[680px] md:w-[760px] h-[250px] sm:h-[310px]">
            {/* 1. แผ่นซ้าย: กระดาษสมุดกริดสันห่วง (Spiral Grid Note) */}
            <div
              style={{
                transform: `translate3d(${tilt.x * -6}px, ${tilt.y * -4}px, 0) rotate(-3.5deg)`,
              }}
              className="absolute left-2 sm:left-8 top-4 w-[185px] sm:w-[270px] h-[200px] sm:h-[255px] rounded-xl bg-[#fbf8f1] border border-border shadow-[0_12px_28px_-10px_rgba(92,75,65,0.16)] transition-transform duration-300 ease-out"
            >
              <div
                className="w-full h-full rounded-xl opacity-55"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #e5ddd0 1px, transparent 1px), linear-gradient(to bottom, #e5ddd0 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />

              {/* ห่วงสันเกลียวด้านซ้าย */}
              <div className="absolute -left-2.5 top-5 bottom-5 flex flex-col justify-between">
                {[...Array(7)].map((_, idx) => (
                  <span
                    key={idx}
                    className="w-4 h-1.5 rounded-full border border-espresso/40 bg-background block"
                  />
                ))}
              </div>

              {/* เทปแปะด้านบนสมุด */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 rotate-2 bg-[#dfd2be]/85 border border-espresso/15" />

              {/* โพสต์อิทสีชมพูพีชพับมุมล่างซ้าย */}
              <div className="absolute -left-5 bottom-6 w-16 h-16 sm:w-20 sm:h-20 rotate-6 rounded-sm bg-[#f4dfe0] border border-espresso/15 shadow-xs" />
            </div>

            {/* 2. แผ่นกลาง: กระดาษครีม + โพสต์อิทเหลือง "say hello!" */}
            <div
              style={{
                transform: `translate3d(${tilt.x * 4}px, ${tilt.y * -5}px, 0) rotate(1.5deg)`,
              }}
              className="absolute left-1/2 -translate-x-1/2 top-2 w-[210px] sm:w-[300px] h-[210px] sm:h-[260px] rounded-lg bg-[#f9f5eb] border border-border/90 shadow-[0_10px_24px_-10px_rgba(92,75,65,0.12)] transition-transform duration-300 ease-out"
            >
              {/* โพสต์อิทสีเหลืองเนยด้านบนขวา */}
              <div className="absolute -top-6 right-5 sm:right-8 w-24 sm:w-28 h-20 sm:h-24 rotate-2 bg-[#f8f0c6] border border-espresso/15 shadow-sm flex flex-col items-center justify-start pt-3">
                <span className="font-serif italic text-sm sm:text-base text-foreground/85">
                  say hello!
                </span>
              </div>

              {/* เทปแปะด้านล่าง */}
              <div className="absolute -bottom-2.5 left-12 w-20 h-4 -rotate-3 bg-[#d8cbb8]/80" />
            </div>

            {/* 3. แผ่นขวา: กระดาษโน้ต + ตราประทับ + โพลารอยด์ + รอยวงกาแฟ */}
            <div
              style={{
                transform: `translate3d(${tilt.x * 7}px, ${tilt.y * 5}px, 0) rotate(3deg)`,
              }}
              className="absolute right-2 sm:right-8 top-6 w-[180px] sm:w-[260px] h-[195px] sm:h-[245px] rounded-xl bg-[#f7f2e7] border border-border shadow-[0_12px_28px_-10px_rgba(92,75,65,0.15)] transition-transform duration-300 ease-out"
            >
              {/* เทปตารางด้านบน */}
              <div className="absolute -top-3 left-8 w-16 h-4 -rotate-3 bg-[#e6dccb]/85 border border-espresso/10" />

              {/* ตราประทับวงกลม PLAYWITHTHEA 2026 STUDIO */}
              <div className="absolute -top-5 -right-3 sm:-right-5 w-16 h-16 sm:w-20 sm:h-20 rotate-12 rounded-full bg-card/95 border border-espresso/45 flex flex-col items-center justify-center text-espresso shadow-xs">
                <span className="font-mono text-[6px] sm:text-[7px] tracking-widest uppercase">
                  PLAYWITHTHEA
                </span>
                <span className="font-mono text-[10px] sm:text-xs font-semibold my-0.5">
                  2026
                </span>
                <span className="font-mono text-[6px] sm:text-[7px] tracking-widest uppercase">
                  STUDIO
                </span>
              </div>

              {/* รอยวงแก้วกาแฟจางๆ มุมขวาล่าง */}
              <div className="hidden sm:block absolute -right-6 -bottom-5 w-24 h-24 rounded-full border-[3px] border-[#cbb89d]/35" />

              {/* รูปโพลารอยด์จิ๋วมุมขวาล่าง */}
              <div className="hidden sm:flex flex-col items-center justify-between absolute right-4 bottom-3 w-24 h-28 rotate-6 rounded-sm bg-card border border-border p-1.5 pb-4 shadow-sm">
                <div className="w-full h-full bg-[#efe8dc] overflow-hidden flex items-center justify-center">
                  {!polaroidErr ? (
                    <img
                      src={CONTACT_DATA.polaroidImage}
                      alt=""
                      onError={() => setPolaroidErr(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <svg viewBox="0 0 64 64" className="w-12 h-12">
                      <circle cx="32" cy="44" r="16" fill="#d9c6b0" />
                      <rect
                        x="20"
                        y="24"
                        width="16"
                        height="11"
                        rx="2"
                        fill="#9fb1c4"
                        stroke="#5c4b41"
                        strokeWidth="1.5"
                      />
                      <circle cx="42" cy="22" r="6" fill="#5c4b41" />
                      <path d="M36 36 C36 29, 48 29, 48 36" fill="#9fb1c4" />
                    </svg>
                  )}
                </div>
              </div>
            </div>

            {/* === Doodle วาดเส้นน่ารักๆ รอบ Collage === */}
            {/* แก้วกาแฟ (ซ้ายบน) */}
            <svg
              viewBox="0 0 48 48"
              className="hidden sm:block absolute -left-8 top-10 w-11 h-11 text-espresso/75"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            >
              <path d="M18 10c0-2 2-2 2-4M24 10c0-2 2-2 2-4" />
              <path d="M12 18h20v10a10 10 0 0 1-20 0V18Z" fill="#efe6d8" />
              <path d="M32 20h4a3 3 0 0 1 0 6h-4" />
              <path d="M9 38h26" />
            </svg>

            {/* กิ่งใบไม้ (ซ้ายล่าง) */}
            <svg
              viewBox="0 0 48 48"
              className="hidden sm:block absolute -left-6 bottom-6 w-12 h-12 text-[#6b7c65]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M10 38C18 30 26 22 34 12" />
              <path d="M18 30c-5-1-7-5-5-8 3-2 7 0 5 8Z" fill="#dce5d8" />
              <path d="M24 24c1-5 5-7 8-5 2 3 0 7-8 5Z" fill="#dce5d8" />
              <path d="M22 32c5-1 8 2 7 5-3 2-7 0-7-5Z" fill="#dce5d8" />
            </svg>

            {/* โน้ตบุ๊กจิ๋ว (ด้านบนเหนือคำว่า let's) */}
            <svg
              viewBox="0 0 56 44"
              className="hidden sm:block absolute left-[41%] -top-7 w-12 h-10 -rotate-6 text-espresso/80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            >
              <rect x="12" y="8" width="32" height="20" rx="2" fill="#dfe6ed" />
              <path d="M6 28h44l-3 5H9l-3-5Z" fill="#f5efe4" />
            </svg>

            {/* กล้องถ่ายรูป (ด้านล่างใต้คำว่า let's) */}
            <svg
              viewBox="0 0 52 40"
              className="hidden sm:block absolute left-[40%] bottom-4 w-11 h-9 rotate-3 text-espresso/80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <rect x="6" y="10" width="40" height="24" rx="4" fill="#f4e1e0" />
              <path d="M18 10l3-4h10l3 4" fill="#efe6d8" />
              <circle cx="26" cy="22" r="7" fill="#fbf8f1" />
              <circle cx="26" cy="22" r="3" />
            </svg>

            {/* น้องแมวเหมียว (ด้านล่างใต้คำว่า talk) */}
            <svg
              viewBox="0 0 54 50"
              className="hidden sm:block absolute right-[27%] bottom-2 w-12 h-11 text-espresso/80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M15 22V11l7 6h10l7-6v11c3 3 4 7 4 12 0 7-6 11-16 11s-16-4-16-11c0-5 1-9 4-12Z"
                fill="#fbf8f1"
              />
              <circle cx="22" cy="24" r="1.3" fill="currentColor" />
              <circle cx="32" cy="24" r="1.3" fill="currentColor" />
              <path d="M25 27c1 1 3 1 4 0" />
              <path d="M10 24h5M10 27h5M39 24h5M39 27h5" />
            </svg>

            {/* โคมไฟตั้งโต๊ะ (ขวา) */}
            <svg
              viewBox="0 0 48 52"
              className="hidden sm:block absolute -right-7 top-16 w-11 h-12 text-espresso/75"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 16l10-6 6 10-12 4-4-8Z" fill="#f4e1e0" />
              <path d="M26 14l8 12-6 14" />
              <path d="M18 40h18" />
            </svg>

            {/* === ประกายดาว ✦ วางในพื้นที่ว่างรอบนอก ไม่ทับชิ้นส่วนอื่น === */}
            {/* ดวงซ้ายบน (นอกขอบสมุดกริด) */}
            <span className="absolute -left-2 sm:-left-12 -top-3 text-espresso/55 text-base">
              ✦
            </span>

            {/* ดวงขวาบน (ลอยเดี่ยวเหนือตราประทับด้านนอก) */}
            <span className="absolute right-3 sm:-right-10 -top-7 text-espresso/60 text-lg">
              ✦
            </span>

            {/* ดวงขวาล่าง (พื้นที่ว่างใต้โคมไฟ) */}
            <span className="hidden sm:inline absolute -right-11 bottom-8 text-espresso/50 text-xs">
              ✦
            </span>
          </div>
        </div>

        {/* === เลเยอร์ข้อความหลักด้านหน้า === */}
        <div className="relative z-10 px-4">
          <h3 className="text-6xl sm:text-7xl md:text-8xl tracking-tight leading-none text-foreground drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]">
            <span className="font-semibold">let&apos;s </span>
            <span className="font-serif italic font-normal text-foreground/90">
              talk
            </span>
          </h3>
        </div>
      </div>

      {/* คำโปรย + ปุ่มแคปซูล 4 ปุ่มด้านล่าง */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-2xl mx-auto pb-8">
        <p className="font-sans text-sm sm:text-base text-espresso/90 leading-relaxed max-w-lg">
          Open to full-stack development, UX/UI design, and data-driven product
          roles, as well as freelance collaborations.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={handleCopyEmail}
            title="Click to copy email"
            className={`px-5 py-2.5 rounded-full border border-border shadow-[2px_2px_0px_#dfd6c7] hover:-translate-y-0.5 font-mono text-xs text-foreground tracking-wide transition-all duration-200 cursor-pointer ${
              copied ? "bg-[#e3ece1]" : "bg-[#dfe6ed]/90 hover:bg-[#dfe6ed]"
            }`}
          >
            {copied ? "copied to clipboard ✓" : CONTACT_DATA.email}
          </button>

          <a
            href={CONTACT_DATA.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-[#f6ecc4]/90 hover:bg-[#f6ecc4] border border-border shadow-[2px_2px_0px_#dfd6c7] hover:-translate-y-0.5 font-mono text-xs text-foreground tracking-wide transition-all duration-200"
          >
            Download CV ↗
          </a>

          {CONTACT_DATA.socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2.5 rounded-full ${item.pillClass} border border-border shadow-[2px_2px_0px_#dfd6c7] hover:-translate-y-0.5 font-mono text-xs text-foreground tracking-wide transition-all duration-200`}
            >
              {item.label} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Footer ปิดท้าย */}
      <footer className="relative z-20 w-full pt-6 border-t border-border/70 flex items-center justify-between font-mono text-[11px] text-espresso/70">
        <span>© 2026 Thitaree Lumsan · Bangkok</span>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="px-3.5 py-1 rounded-full bg-card border border-border shadow-[2px_2px_0px_#dfd6c7] hover:-translate-y-0.5 text-espresso hover:text-foreground transition-all duration-200 cursor-pointer"
        >
          top ↑
        </button>
      </footer>
    </section>
  );
}