"use client";

import DynamicLanyard from "./landyard/DynamicLanyard";

export default function ProfileSection() {
  return (
    <div>
      <div className="flex flex-row items-center justify-center w-full max-w-7xl flex-1 px-4 sm:px-6 text-center gap-2">
        <h1 className="text-foreground font-medium text-8xl">01</h1>
        <h2 className="text-primary font-semibold text-xl">
          creator profile and resume
        </h2>
      </div>

      <div className="flex flex-col items-center w-full left-0 right-0 max-w-7xl flex-1 px-4 sm:px-6 text-center gap-2 mt-4">
        <div className="w-full h-[460px] sm:h-[500px]">
          <DynamicLanyard
            strapColor="#93a3bc"
            metal="silver"
            finish="glossy"
            cardData={{
              brandName: "playwiththea",
              photoUrl: "/avatar/profile-photo.jpg",
              fullName: "THITAREE LUMSAN",
              roleLine1: "applied computer science",
              roleLine2: "frontend dev · ux/ui · creator",
              basedIn: "Bangkok, TH",
              openTo: "dev · ui/ux · freelance",
              idCode: "ID · 2026",
              accentColor: "#93a3bc",
              backHeading: "Hi, I'm Kwan!",
              backBio:
                "Year 2 Applied CS student at KMUTT who loves turning logic into cozy web experiences & 2D art.",
              email: "thitaree1811@gmail.com",
              github: "github.com/Meow-nah-ngo",
              social: "@k_thxl",
            }}
          />
        </div>

        <span className="font-mono text-[11px] text-neutral-400 -mt-4">
          drag to swing · tap to flip
        </span>
      </div>
    </div>
  );
}