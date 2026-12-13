"use client";

import { useState, useRef, useEffect } from "react";
import { AVATAR_LAYERS, DESK_ASSETS } from "./avatarData";
import { useAvatarBehavior } from "./useAvatarBehavior";
import { LIFESTYLE_ITEMS } from "./lifestyleData";
import { FOLDER_CARDS } from "./folderCardData";
import FolderPeekCard from "./FolderPeekCard";
import { playAssetSound } from "./soundAssets";

const DEBUG_HITBOX = false;

interface InteractiveAvatarProps {
  thoughtText?: string;
}

export default function InteractiveAvatar({
  thoughtText,
}: InteractiveAvatarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const folderCardRef = useRef<HTMLDivElement>(null);
  const swingTimerRef = useRef<NodeJS.Timeout | null>(null);
  const bubbleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const { mode, isBlinking } = useAvatarBehavior(containerRef);
  const [hoveredAsset, setHoveredAsset] = useState<string | null>(null);
  const [swingingAsset, setSwingingAsset] = useState<string | null>(null);

  // State สำหรับ Mini Speech Bubble
  const [activeBubble, setActiveBubble] = useState<{
    id: string;
    text: string;
    top: string;
    left: string;
  } | null>(null);

  // State สำหรับ Folder Peek Card
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);

  // ================= State สำหรับจับลาก & โยนกล่องความคิด ซ้าย-ขวา =================
  const [thoughtSide, setThoughtSide] = useState<"right" | "left">("right");
  const [isDraggingThought, setIsDraggingThought] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef({ x: 0, y: 0 });

  const handleThoughtPointerDown = (e: React.PointerEvent) => {
    e.stopPropagation();
    setIsDraggingThought(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleThoughtPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingThought) return;
    setDragOffset({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleThoughtPointerUp = (e: React.PointerEvent) => {
    if (!isDraggingThought) return;
    setIsDraggingThought(false);

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;

      if (e.clientX < centerX) {
        setThoughtSide("left");
      } else {
        setThoughtSide("right");
      }
    }

    setDragOffset({ x: 0, y: 0 });
  };
  // =========================================================================

  useEffect(() => {
    return () => {
      if (swingTimerRef.current) clearTimeout(swingTimerRef.current);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const handleAssetClick = (
    id: string,
    behavior: string,
    hitbox?: { top: string; left: string; width: string; height: string }
  ) => {
    playAssetSound(id);

    // 0. คลิกตัวละคร -> เลื่อนลงหน้าโปรไฟล์ (#about)
    if (id === "character") {
      setActiveBubble(null);
      setActiveFolderId(null);
      const aboutSection = document.getElementById("about");
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    // 1. พวงกุญแจ: แกว่งแรง
    if (behavior === "swing") {
      setSwingingAsset(id);
      if (swingTimerRef.current) clearTimeout(swingTimerRef.current);
      swingTimerRef.current = setTimeout(() => setSwingingAsset(null), 1200);
    }

    // 2. เปิด/สลับการ์ดแฟ้ม
    if (FOLDER_CARDS[id]) {
      setActiveBubble(null);
      setActiveFolderId((prev) => {
        const next = prev === id ? null : id;
        // บนมือถือ ให้เลื่อนลงให้เห็นการ์ดแฟ้มที่เปิดขึ้นด้านล่างเล็กน้อย
        if (next && window.innerWidth < 1024) {
          setTimeout(() => {
            folderCardRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
            });
          }, 80);
        }
        return next;
      });
      return;
    }

    // 3. Mini Speech Bubble
    const lifestyle = LIFESTYLE_ITEMS[id];
    if (lifestyle?.type === "bubble" && lifestyle.messages && hitbox) {
      const candidates = lifestyle.messages.filter(
        (msg) => msg !== activeBubble?.text
      );
      const randomMsg =
        candidates[Math.floor(Math.random() * candidates.length)] ||
        lifestyle.messages[0];

      setActiveFolderId(null);
      setActiveBubble({
        id,
        text: randomMsg,
        top: hitbox.top,
        left: hitbox.left,
      });

      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = setTimeout(() => {
        setActiveBubble(null);
      }, 3200);
    }
  };

  const getMotionClass = () => {
    if (mode === "left") return "-translate-x-[3px] -rotate-[0.8deg]";
    if (mode === "right") return "translate-x-[3px] rotate-[0.8deg]";
    return "translate-x-0 rotate-0";
  };

  const selectedFolder = activeFolderId ? FOLDER_CARDS[activeFolderId] : null;

  return (
    <div className="relative w-full max-w-[1160px] mx-auto px-2 sm:px-4 flex flex-col items-center">
      {/* กรอบตัวละคร */}
      <div
        ref={containerRef}
        className="relative w-full max-w-[420px] sm:max-w-[540px] lg:max-w-[600px] aspect-square select-none"
      >
        {/* Preload เฟรมหลับตา */}
        <div className="hidden">
          <img src={AVATAR_LAYERS.character.idle.blink} alt="" />
          <img src={AVATAR_LAYERS.character.left.blink} alt="" />
          <img src={AVATAR_LAYERS.character.right.blink} alt="" />
        </div>

        {/* Layer 1: เก้าอี้ */}
        <img
          src={AVATAR_LAYERS.chair}
          alt="Chair"
          className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
        />

        {/* Layer 2: ขาและฐานโต๊ะ */}
        <img
          src={AVATAR_LAYERS.tableBase}
          alt="Table Base"
          className="absolute inset-0 w-full h-full object-contain pointer-events-none z-20"
        />

        {/* Layer 3: ตัวละคร */}
        <div
          className={`absolute inset-0 w-full h-full pointer-events-none z-30 transition-transform duration-300 ease-out origin-bottom ${getMotionClass()}`}
        >
          {(["idle", "left", "right"] as const).map((dir) => (
            <img
              key={dir}
              src={
                isBlinking
                  ? AVATAR_LAYERS.character[dir].blink
                  : AVATAR_LAYERS.character[dir].open
              }
              alt={`Character ${dir}`}
              className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-200 ease-in-out ${
                mode === dir ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>

        {/* Layer 3.5: กล่องความคิดคำทักทาย (จับลาก & โยนสลับฝั่ง ซ้าย-ขวา ได้) */}
        {thoughtText !== undefined && (
          <div
            onPointerDown={handleThoughtPointerDown}
            onPointerMove={handleThoughtPointerMove}
            onPointerUp={handleThoughtPointerUp}
            onPointerCancel={handleThoughtPointerUp}
            style={{
              transform: isDraggingThought
                ? `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${Math.max(
                    -14,
                    Math.min(14, dragOffset.x * 0.08)
                  )}deg) scale(1.06)`
                : "translate3d(0, 0, 0) rotate(0deg) scale(1)",
            }}
            className={`absolute top-[4%] sm:top-[8%] z-[65] touch-none select-none cursor-grab active:cursor-grabbing ${
              thoughtSide === "right"
                ? "right-[2%] sm:right-[6%]"
                : "left-[2%] sm:left-[6%]"
            } ${
              isDraggingThought
                ? "transition-none"
                : "transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            }`}
            title="Drag & throw left or right!"
          >
            {/* ตัวกล่องลอย */}
            <div className={!isDraggingThought ? "animate-thought-float" : ""}>
              <div className="relative bg-white/95 backdrop-blur-xs border border-neutral-200/90 shadow-sm hover:shadow-md rounded-xl sm:rounded-2xl px-2.5 sm:px-3.5 py-1 sm:py-1.5 min-w-[68px] sm:min-w-[92px] flex items-center justify-center transition-shadow">
                <span className="text-[11px] sm:text-sm font-medium text-neutral-700 tracking-tight">
                  {thoughtText}
                </span>
                <span
                  className="inline-block w-[1.5px] sm:w-[2px] h-3 sm:h-3.5 ml-0.5 bg-primary animate-pulse"
                  aria-hidden="true"
                />
              </div>

              {/* หางฟองความคิด */}
              {thoughtSide === "right" ? (
                <>
                  <span className="absolute -bottom-1.5 sm:-bottom-2 left-2 sm:left-2.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white border border-neutral-200/90 shadow-2xs" />
                  <span className="absolute -bottom-3 sm:-bottom-4 left-0.5 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white border border-neutral-200/90" />
                </>
              ) : (
                <>
                  <span className="absolute -bottom-1.5 sm:-bottom-2 right-2 sm:right-2.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white border border-neutral-200/90 shadow-2xs" />
                  <span className="absolute -bottom-3 sm:-bottom-4 right-0.5 w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white border border-neutral-200/90" />
                </>
              )}
            </div>
          </div>
        )}

        {/* Layer 4: หน้าโต๊ะไม้ */}
        <img
          src={AVATAR_LAYERS.tableTop}
          alt="Table Top"
          className="absolute inset-0 w-full h-full object-contain pointer-events-none z-40"
        />

        {/* Layer 5: สิ่งของทั้งหมด */}
        {DESK_ASSETS.filter((asset) => Boolean(asset.src)).map((asset) => {
          const isHovered = hoveredAsset === asset.id;
          const isClicked = swingingAsset === asset.id;
          const behavior = asset.behavior ?? "scale";

          const swingClass =
            behavior === "swing"
              ? isClicked
                ? "animate-charm-swing"
                : "animate-charm-gentle"
              : "";

          let customTransform: string | undefined = undefined;
          if (behavior === "scale") {
            customTransform = isHovered ? "scale(1.18)" : "scale(1)";
          } else if (behavior === "slide") {
            customTransform = isHovered
              ? "translateX(30px) rotate(40deg)"
              : "translateX(0px) rotate(0deg)";
          }

          return (
            <img
              key={asset.id}
              src={asset.src}
              alt={asset.alt}
              style={{
                transformOrigin: asset.origin,
                ...(customTransform ? { transform: customTransform } : {}),
              }}
              className={`absolute inset-0 w-full h-full object-contain pointer-events-none transition-transform ${
                behavior === "slide" ? "duration-700" : "duration-300"
              } ease-out ${isHovered ? "z-[55]" : asset.zIndex} ${swingClass}`}
            />
          );
        })}

        {/* Layer 6: Hitbox รับเมาส์และคลิกเฉพาะจุด */}
        {DESK_ASSETS.filter(
          (asset) => (asset.behavior ?? "scale") !== "static" && asset.hitbox
        ).map((asset) => {
          const behavior = asset.behavior ?? "scale";
          return (
            <div
              key={`hitbox-${asset.id}`}
              onMouseEnter={() => setHoveredAsset(asset.id)}
              onMouseLeave={() => setHoveredAsset(null)}
              onClick={() => handleAssetClick(asset.id, behavior, asset.hitbox)}
              style={asset.hitbox}
              className={`absolute ${
                asset.id === "character" ? "z-[58]" : "z-[60]"
              } cursor-pointer ${
                DEBUG_HITBOX ? "border border-red-500 bg-red-500/20" : ""
              }`}
              title={asset.alt}
            />
          );
        })}

        {/* Layer 7: Mini Speech Bubble (คุมขอบเขตไม่ให้ล้นออกนอกจอมือถือ) */}
        {activeBubble && (
          <div
            style={{
              top: `max(8px, calc(${activeBubble.top} - 38px))`,
              left: `clamp(8px, calc(${activeBubble.left} - 32px), calc(100% - 170px))`,
            }}
            className="absolute z-[70] pointer-events-none animate-bounce"
          >
            <div className="bg-neutral-900/95 text-white text-[10px] sm:text-xs font-medium px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl shadow-md max-w-[162px] sm:max-w-[230px] leading-snug text-center">
              {activeBubble.text}
            </div>
          </div>
        )}
      </div>

      {/* Layer 8: การ์ดแฟ้ม (บนมือถือเรียงใต้โต๊ะตรงกลาง / บนจอคอมลอยตามตำแหน่ง cardPosition) */}
      {selectedFolder && (
        <div
          ref={folderCardRef}
          className={`w-full flex justify-center mt-2 sm:mt-3 lg:mt-0 lg:block lg:w-auto lg:absolute ${selectedFolder.cardPosition} z-[75]`}
        >
          <FolderPeekCard
            key={selectedFolder.id}
            item={selectedFolder}
            onClose={() => setActiveFolderId(null)}
          />
        </div>
      )}
    </div>
  );
}