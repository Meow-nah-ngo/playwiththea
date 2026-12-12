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
  const swingTimerRef = useRef<NodeJS.Timeout | null>(null);
  const bubbleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const { mode, isBlinking } = useAvatarBehavior(containerRef);
  const [hoveredAsset, setHoveredAsset] = useState<string | null>(null);
  const [swingingAsset, setSwingingAsset] = useState<string | null>(null);

  // State สำหรับ Mini Speech Bubble (keychain, coffee, cake)
  const [activeBubble, setActiveBubble] = useState<{
    id: string;
    text: string;
    top: string;
    left: string;
  } | null>(null);

  // State สำหรับ Folder Peek Card (laptop, tablet, notebook, camera, books, basketball)
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);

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

    // 1. พวงกุญแจ: แกว่งแรง
    if (behavior === "swing") {
      setSwingingAsset(id);
      if (swingTimerRef.current) clearTimeout(swingTimerRef.current);
      swingTimerRef.current = setTimeout(() => setSwingingAsset(null), 1200);
    }

    // 2. ถ้าเป็นของที่มี Folder Peek Card ให้เปิด/สลับการ์ดแฟ้ม
    if (FOLDER_CARDS[id]) {
      setActiveBubble(null);
      setActiveFolderId((prev) => (prev === id ? null : id));
      return;
    }

    // 3. ถ้าเป็นของที่มี Mini Speech Bubble (keychain, coffee, cake)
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
    <div className="relative w-full max-w-[1060px] mx-auto flex flex-col items-center">
      {/* กรอบตัวละคร 500x500 อยู่ตรงกลางเหมือนเดิม */}
      <div
        ref={containerRef}
        className="relative w-full max-w-[500px] aspect-square select-none"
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

        {/* Layer 3.5: กล่องความคิดคำทักทาย */}
        {thoughtText !== undefined && (
          <div className="absolute top-[8%] right-[4%] sm:right-[6%] z-[45] pointer-events-none animate-thought-float">
            <div className="relative bg-white/95 backdrop-blur-xs border border-neutral-200/90 shadow-sm rounded-2xl px-3.5 py-1.5 min-w-[76px] sm:min-w-[92px] flex items-center justify-center">
              <span className="text-xs sm:text-sm font-medium text-neutral-700 tracking-tight">
                {thoughtText}
              </span>
              <span
                className="inline-block w-[2px] h-3.5 ml-0.5 bg-primary animate-pulse"
                aria-hidden="true"
              />
            </div>
            <span className="absolute -bottom-2 left-2.5 w-2.5 h-2.5 rounded-full bg-white border border-neutral-200/90 shadow-2xs" />
            <span className="absolute -bottom-4 left-0.5 w-1.5 h-1.5 rounded-full bg-white border border-neutral-200/90" />
          </div>
        )}

        {/* Layer 4: หน้าโต๊ะไม้ */}
        <img
          src={AVATAR_LAYERS.tableTop}
          alt="Table Top"
          className="absolute inset-0 w-full h-full object-contain pointer-events-none z-40"
        />

        {/* Layer 5: สิ่งของทั้งหมด */}
        {DESK_ASSETS.map((asset) => {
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
              className={`absolute z-[60] cursor-pointer ${
                DEBUG_HITBOX ? "border border-red-500 bg-red-500/20" : ""
              }`}
              title={asset.alt}
            />
          );
        })}

        {/* Layer 7: Mini Speech Bubble */}
        {activeBubble && (
          <div
            style={{
              top: `calc(${activeBubble.top} - 38px)`,
              left: activeBubble.left,
            }}
            className="absolute -translate-x-1/4 z-[70] pointer-events-none animate-bounce"
          >
            <div className="bg-neutral-900/90 text-white text-[11px] sm:text-xs font-medium px-3 py-1.5 rounded-xl shadow-md whitespace-nowrap">
              {activeBubble.text}
            </div>
          </div>
        )}
      </div>

      {/* Layer 8: แสดงด้านข้างเมื่อจอกว้าง 1024px ขึ้นไป (lg:) และแสดงด้านล่างเมื่อจอเล็กกว่านั้น */}
      {selectedFolder && (
        <div
          className={`w-full flex justify-center lg:block lg:w-auto lg:absolute ${selectedFolder.cardPosition} z-[75]`}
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