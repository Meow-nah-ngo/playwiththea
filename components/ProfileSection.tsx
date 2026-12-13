"use client";

import { useEffect, useState } from "react";
import DynamicLanyard from "./landyard/DynamicLanyard";
import ProfileBio from "./profile/ProfileBio";
import ProfileTools from "./profile/ProfileTools";
import { CARD_PROFILE_DATA } from "./profile/profileData";

export default function ProfileSection() {
  const [anchor, setAnchor] = useState<"left" | "center">("left");

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1023px)"); // จอเล็กกว่า lg ให้บัตรอยู่ตรงกลาง
    const updateAnchor = () => setAnchor(media.matches ? "center" : "left");

    updateAnchor();
    media.addEventListener("change", updateAnchor);
    return () => media.removeEventListener("change", updateAnchor);
  }, []);

  return (
    <section id="about" className="w-full max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex flex-row items-center justify-start w-full text-center gap-2">
        <h1 className="text-foreground font-medium text-7xl">01</h1>
        <h2 className="text-primary font-semibold text-xl">
          creator profile and resume
        </h2>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start m-3">
        {/* คอลัมน์ซ้าย: Lanyard */}
        <div className="lg:col-span-4 lg:sticky lg:top-14 flex flex-col items-center lg:items-start">
          <div className="w-[360px] sm:w-[680px] h-[520px] sm:h-[560px] pointer-events-none">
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

          <span className="w-[240px] text-center font-mono text-[11px] text-neutral-400 -mt-4">
            drag to swing · tap to flip
          </span>
        </div>

        {/* คอลัมน์ขวา: Bio + Tools */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start z-20">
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