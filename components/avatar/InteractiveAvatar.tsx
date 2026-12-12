"use client";

import { useState, useRef, useEffect } from "react";
import { AVATAR_LAYERS, DESK_ASSETS } from "./avatarData";
import { useAvatarBehavior } from "./useAvatarBehavior";

const DEBUG_HITBOX = false;

interface InteractiveAvatarProps {
  thoughtText?: string;
}

export default function InteractiveAvatar({
  thoughtText,
}: InteractiveAvatarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const swingTimerRef = useRef<NodeJS.Timeout | null>(null);

  const { mode, isBlinking } = useAvatarBehavior(containerRef);
  const [hoveredAsset, setHoveredAsset] = useState<string | null>(null);
  const [swingingAsset, setSwingingAsset] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (swingTimerRef.current) clearTimeout(swingTimerRef.current);
    };
  }, []);

  const handleAssetClick = (id: string, behavior: string) => {
    if (behavior === "swing") {
      setSwingingAsset(id);
      if (swingTimerRef.current) clearTimeout(swingTimerRef.current);
      swingTimerRef.current = setTimeout(() => {
        setSwingingAsset(null);
      }, 1200);
    }
  };

  const getMotionClass = () => {
    if (mode === "left") return "-translate-x-[3px] -rotate-[0.8deg]";
    if (mode === "right") return "translate-x-[3px] rotate-[0.8deg]";
    return "translate-x-0 rotate-0";
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[500px] aspect-square mx-auto select-none"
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

      {/* Layer 3.5: กล่องความคิด (Thought Bubble) ข้างศีรษะตัวละคร */}
      {thoughtText !== undefined && (
        <div
          className="
            absolute top-[8%] right-[4%] sm:right-[6%] z-[45]
            pointer-events-none animate-thought-float
          "
        >
          {/* ตัวก้อนเมฆ/กล่องข้อความ */}
          <div className="relative bg-white/95 backdrop-blur-xs border border-neutral-200/90 shadow-sm rounded-2xl px-3.5 py-1.5 min-w-[76px] sm:min-w-[92px] flex items-center justify-center">
            <span className="text-xs sm:text-sm font-medium text-neutral-700 tracking-tight">
              {thoughtText}
            </span>
            <span
              className="inline-block w-[2px] h-3.5 ml-0.5 bg-primary animate-pulse"
              aria-hidden="true"
            />
          </div>

          {/* จุดฟองความคิดไล่ระดับลงมาหาศีรษะตัวละคร (ซ้ายล่างของกล่อง) */}
          <span
            className="absolute -bottom-2 left-2.5 w-2.5 h-2.5 rounded-full bg-white border border-neutral-200/90 shadow-2xs"
            aria-hidden="true"
          />
          <span
            className="absolute -bottom-4 left-0.5 w-1.5 h-1.5 rounded-full bg-white border border-neutral-200/90"
            aria-hidden="true"
          />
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
            onClick={() => handleAssetClick(asset.id, behavior)}
            style={asset.hitbox}
            className={`absolute z-[60] cursor-pointer ${
              DEBUG_HITBOX ? "border border-red-500 bg-red-500/20" : ""
            }`}
            title={asset.alt}
          />
        );
      })}
    </div>
  );
}