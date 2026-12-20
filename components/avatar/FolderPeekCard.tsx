"use client";

import Link from "next/link";
import { FolderCardItem } from "./folderCardData";

interface FolderPeekCardProps {
  item: FolderCardItem;
  onClose: () => void;
}

export default function FolderPeekCard({ item, onClose }: FolderPeekCardProps) {
  const isExternal = item.href?.startsWith("http");
  const isHashLink = item.href?.startsWith("#");
  const hasPreviews = Boolean(item.previews && item.previews.length > 0);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClose();

    if (isHashLink && item.href) {
      const targetId = item.href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", item.href);
      }
    }
  };

  const CardBody = (
    <div className="group relative w-full max-w-[300px] sm:max-w-[330px] mx-auto animate-folder-pop cursor-pointer select-none">
      {/* 1. รูปพรีวิว 3 ใบ (จัดกึ่งกลางการ์ดเป๊ะ + เว้นระยะไม่บังข้อความ) */}
      {hasPreviews && item.previews && (
        <div className="relative h-24 sm:h-28 w-full flex justify-center items-end -mb-2 sm:-mb-3 z-0">
          {/* ใบซ้าย */}
          <div className="animate-peek-1 shrink-0">
            <div className="w-[100px] sm:w-[114px] h-[80px] sm:h-[92px] rounded-xl overflow-hidden bg-white border-2 border-white shadow-sm -rotate-6 translate-y-2 transition-all duration-300 ease-out group-hover:-translate-y-3 group-hover:-translate-x-2 group-hover:-rotate-8 group-hover:shadow-lg hover:!z-30 hover:!scale-105">
              <img
                src={item.previews[0]}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* ใบกลาง */}
          <div className="animate-peek-2 shrink-0 -mx-5 sm:-mx-6 z-10">
            <div className="w-[112px] sm:w-[128px] h-[90px] sm:h-[102px] rounded-xl overflow-hidden bg-white border-2 border-white shadow-md translate-y-1 transition-all duration-300 ease-out group-hover:-translate-y-5 group-hover:shadow-xl hover:!z-30 hover:!scale-105">
              <img
                src={item.previews[1]}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* ใบขวา */}
          <div className="animate-peek-3 shrink-0">
            <div className="w-[100px] sm:w-[114px] h-[80px] sm:h-[92px] rounded-xl overflow-hidden bg-white border-2 border-white shadow-sm rotate-6 translate-y-2 transition-all duration-300 ease-out group-hover:-translate-y-3 group-hover:translate-x-2 group-hover:rotate-8 group-hover:shadow-lg hover:!z-30 hover:!scale-105">
              <img
                src={item.previews[2]}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. ตัวการ์ดสีขาว (Padding ซ้าย-ขวาเท่ากันเป๊ะ) */}
      <div className="relative z-10 bg-white border border-[#e6e1d8] rounded-2xl px-5 py-4 sm:px-5 sm:py-5 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 ease-out group-hover:shadow-[0_16px_36px_-10px_rgba(0,0,0,0.14)] group-hover:-translate-y-0.5 text-left">
        {/* แถวบน: Tag หมวดหมู่ + ปุ่มปิด */}
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <span className="font-mono text-[10px] sm:text-[11px] tracking-wider text-[#8a7968] uppercase leading-snug">
            {item.tag}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClose();
            }}
            className="w-6 h-6 flex items-center justify-center rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 text-xs transition-colors shrink-0 cursor-pointer"
            aria-label="Close preview"
          >
            ✕
          </button>
        </div>

        {/* แถวล่าง: หัวข้อใหญ่ + ปุ่มวงกลมลูกศร ↗ */}
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 leading-tight break-words">
              {item.title}
            </h3>
            <p className="font-mono text-[10px] sm:text-[11px] text-neutral-400 mt-1.5 leading-snug">
              {item.subtitle}
            </p>
          </div>

          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-primary">
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 17L17 7M17 7H8M17 7v9"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative w-full flex justify-center lg:w-auto">
      {item.href ? (
        <Link
          href={item.href}
          onClick={handleLinkClick}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="w-full max-w-[300px] sm:max-w-[330px]"
        >
          {CardBody}
        </Link>
      ) : (
        CardBody
      )}
    </div>
  );
}