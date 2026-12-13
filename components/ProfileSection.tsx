"use client";

import { useEffect, useState } from "react";
import DynamicLanyard from "./landyard/DynamicLanyard";
import ProfileBio from "./profile/ProfileBio";
import ProfileTools from "./profile/ProfileTools";
import { CARD_PROFILE_DATA } from "./profile/profileData";

export default function ProfileSection() {
  const [anchor, setAnchor] = useState<"left" | "center">("left");

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)");
    const updateAnchor = () => setAnchor(media.matches ? "center" : "left");

    updateAnchor();
    media.addEventListener("change", updateAnchor);
    return () => media.removeEventListener("change", updateAnchor);
  }, []);

  return (
    <section
      id="about"
      className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-28 overflow-x-clip"
    >
      {/* หัวข้อ Section 01 */}
      <div className="flex flex-row items-center justify-start w-full gap-3 mb-6 sm:mb-10">
        <h1 className="text-foreground font-medium text-5xl sm:text-7xl">
          01
        </h1>
        <h2 className="text-primary font-semibold text-xl sm:text-2xl">
          about
        </h2>
      </div>

      {/* โครงสร้างหลัก: ซ้าย (Lanyard) / ขวา (Bio + Tools) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-start">
        {/* คอลัมน์ซ้าย: Lanyard (ปรับความกว้างยืดหยุ่น ไม่ล้นขอบมือถือ) */}
        <div className="lg:col-span-4 lg:sticky lg:top-14 flex flex-col items-center lg:items-start w-full">
          <div className="w-full max-w-[340px] sm:max-w-[480px] lg:max-w-none lg:w-[680px] h-[440px] sm:h-[520px] lg:h-[560px] pointer-events-none">
            <div className="w-full h-full pointer-events-auto">
              <DynamicLanyard
                anchor={anchor}
                strapColor="#93a3bc"
                metal="silver"
                finish="glossy"
                cardData={CARD_PROFILE_DATA}
              />
            </div>
          </div>

          <span className="w-full max-w-[340px] sm:max-w-[350px] text-center font-mono text-[10px] sm:text-[11px] text-neutral-400 -mt-3 sm:-mt-4">
            drag to swing · tap to flip
          </span>
        </div>

        {/* คอลัมน์ขวา: Bio + Tools */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-start z-20">
          <div className="md:col-span-8">
            <ProfileBio />
          </div>
          <div className="md:col-span-4">
            <ProfileTools />
          </div>
        </div>
      </div>
    </section>
  );
}