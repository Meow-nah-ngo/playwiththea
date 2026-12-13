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

    // ถ้าเป็นลิงก์แบบ #id (เช่น #projects, #about) ให้สั่งเลื่อนเองทุกครั้งที่กด แม้ URL เดิมจะค้าง #id นั้นอยู่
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
    <div className="group relative w-full max-w-[270px] sm:max-w-[300px] mx-auto animate-folder-pop cursor-pointer select-none">
      {/* 1. แสดงรูปตัวอย่างเฉพาะการ์ดที่มี previews */}
      {hasPreviews && item.previews && (
        <div className="relative h-16 sm:h-20 w-full flex justify-center items-end px-2 -mb-3 sm:-mb-3.5 z-0">
          {/* ใบซ้าย */}
          <div className="animate-peek-1">
            <div className="w-[76px] sm:w-[90px] h-[66px] sm:h-[78px] rounded-lg sm:rounded-xl overflow-hidden bg-neutral-100 border-2 sm:border-[2.5px] border-white shadow-sm -rotate-6 sm:-rotate-8 translate-y-1.5 group-hover:-translate-y-2 group-hover:-rotate-12 transition-all duration-300">
              <img
                src={item.previews[0]}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* ใบกลาง */}
          <div className="animate-peek-2 -mx-2.5 sm:-mx-3 z-10">
            <div className="w-[84px] sm:w-[98px] h-[72px] sm:h-[84px] rounded-lg sm:rounded-xl overflow-hidden bg-neutral-100 border-2 sm:border-[2.5px] border-white shadow-md group-hover:-translate-y-3 transition-all duration-300">
              <img
                src={item.previews[1]}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* ใบขวา */}
          <div className="animate-peek-3">
            <div className="w-[76px] sm:w-[90px] h-[66px] sm:h-[78px] rounded-lg sm:rounded-xl overflow-hidden bg-neutral-100 border-2 sm:border-[2.5px] border-white shadow-sm rotate-6 sm:rotate-8 translate-y-1.5 group-hover:-translate-y-2 group-hover:rotate-12 transition-all duration-300">
              <img
                src={item.previews[2]}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. ตัวการ์ดแฟ้มสีขาวด้านหน้า */}
      <div className="relative z-10 bg-white border border-neutral-200/90 rounded-2xl p-3.5 sm:p-4 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.12)] text-left">
        {/* แถวบน: Tag หมวดหมู่ + ปุ่มปิด */}
        <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
          <span className="font-mono text-[9px] sm:text-[10px] tracking-wider text-neutral-500 uppercase truncate">
            {item.tag}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClose();
            }}
            className="w-6 h-6 sm:w-5 sm:h-5 flex items-center justify-center rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 text-xs transition-colors shrink-0"
            aria-label="Close preview"
          >
            ✕
          </button>
        </div>

        {/* แถวล่าง: หัวข้อใหญ่ + ปุ่มวงกลมลูกศร ↗ */}
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-neutral-900 leading-none truncate">
              {item.title}
            </h3>
            <p className="font-mono text-[10px] sm:text-[11px] text-neutral-400 mt-1 truncate">
              {item.subtitle}
            </p>
          </div>

          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-neutral-900 text-white flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:scale-105 transition-all duration-200">
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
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
          className="w-full max-w-[270px] sm:max-w-[300px]"
        >
          {CardBody}
        </Link>
      ) : (
        CardBody
      )}
    </div>
  );
}