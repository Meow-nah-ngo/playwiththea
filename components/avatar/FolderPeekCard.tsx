"use client";

import Link from "next/link";
import { FolderCardItem } from "./folderCardData";

interface FolderPeekCardProps {
  item: FolderCardItem;
  onClose: () => void;
}

export default function FolderPeekCard({ item, onClose }: FolderPeekCardProps) {
  const isExternal = item.href?.startsWith("http");
  const hasPreviews = Boolean(item.previews && item.previews.length > 0);

  const CardBody = (
    <div className="group relative w-[265px] sm:w-[290px] animate-folder-pop cursor-pointer select-none">
      {/* 1. แสดงรูปตัวอย่างเฉพาะการ์ดที่มี previews */}
      {hasPreviews && item.previews && (
        <div className="relative h-20 w-full flex justify-center items-end px-2 -mb-3.5 z-0">
          {/* ใบซ้าย (จังหวะที่ 1) */}
          <div className="animate-peek-1">
            <div className="w-[90px] h-[78px] rounded-xl overflow-hidden bg-neutral-100 border-[2.5px] border-white shadow-sm -rotate-8 translate-y-1.5 group-hover:-translate-y-2 group-hover:-rotate-12 transition-all duration-300">
              <img
                src={item.previews[0]}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* ใบกลาง (จังหวะที่ 2 - อยู่หน้าสุดและใหญ่สุด) */}
          <div className="animate-peek-2 -mx-3 z-10">
            <div className="w-[98px] h-[84px] rounded-xl overflow-hidden bg-neutral-100 border-[2.5px] border-white shadow-md group-hover:-translate-y-3 transition-all duration-300">
              <img
                src={item.previews[1]}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* ใบขวา (จังหวะที่ 3) */}
          <div className="animate-peek-3">
            <div className="w-[90px] h-[78px] rounded-xl overflow-hidden bg-neutral-100 border-[2.5px] border-white shadow-sm rotate-8 translate-y-1.5 group-hover:-translate-y-2 group-hover:rotate-12 transition-all duration-300">
              <img
                src={item.previews[2]}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. ตัวการ์ดแฟ้มสีขาวด้านหน้า (ถ้าไม่มีรูปจะแสดงแค่กล่องนี้เดี่ยวๆ) */}
      <div className="relative z-10 bg-white border border-neutral-200/90 rounded-2xl p-4 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.12)] text-left">
        {/* แถวบน: Tag หมวดหมู่ + ปุ่มปิดเล็กๆ */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase truncate">
            {item.tag}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onClose();
            }}
            className="w-5 h-5 flex items-center justify-center rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 text-xs transition-colors"
            aria-label="Close preview"
          >
            ✕
          </button>
        </div>

        {/* แถวล่าง: หัวข้อใหญ่ + ปุ่มวงกลมลูกศร ↗ */}
        <div className="flex items-end justify-between gap-2">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 leading-none">
              {item.title}
            </h3>
            <p className="font-mono text-[11px] text-neutral-400 mt-1">
              {item.subtitle}
            </p>
          </div>

          <div className="w-9 h-9 rounded-full bg-neutral-900 text-white flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:scale-105 transition-all duration-200">
            <svg
              className="w-4 h-4"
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
    <div className="relative">
      {item.href ? (
        <Link
          href={item.href}
          onClick={onClose}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {CardBody}
        </Link>
      ) : (
        CardBody
      )}
    </div>
  );
}