"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import InteractiveAvatar from "@/components/avatar/InteractiveAvatar";
import ProfileSection from "@/components/ProfileSection";
import ProjectSection from "@/components/ProjectSection";
import ContactSection from "@/components/ContactSection";
import WandSparkleLink from "@/components/ui/WandSparkleLink";

const GREETINGS = [
  "Hello!",
  "View CV!",
  "Tap the title!",
  "สวัสดี!",
  "ดู CV สิ!",
  "ลองกดด้านบนสิ!",
  "こんにちは!",
  "履歴書を見る",
  "上を押してみて！",
  "你好!",
  "查看简历",
  "点一下上面！",
  "안녕하세요!",
  "이력서 보기",
  "위 눌러보세요!",
];

export default function Home() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = GREETINGS[wordIndex];
    const typingSpeed = isDeleting ? 55 : 105;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const nextText = currentWord.slice(0, displayText.length + 1);
        setDisplayText(nextText);

        if (nextText === currentWord) {
          setTimeout(() => setIsDeleting(true), 2400);
        }
      } else {
        const nextText = currentWord.slice(0, displayText.length - 1);
        setDisplayText(nextText);

        if (nextText === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % GREETINGS.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex]);

  return (
    <div className="flex flex-col items-center min-h-screen py-5 bg-white text-neutral-900">
      <Navbar />

      <main className="flex flex-col items-center justify-center w-full max-w-7xl flex-1 px-4 sm:px-6 text-center mt-2 mb-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-tight">
          Welcome to{" "}
          <WandSparkleLink
            href="/playground"
            className="font-playfair font-medium italic text-primary"
          >
            playwiththea!
          </WandSparkleLink>
        </h1>

        <div className="w-full my-1">
          <InteractiveAvatar thoughtText={displayText} />
        </div>
        <ProfileSection />
        <ProjectSection />
        <ContactSection />
      </main>
    </div>
  );
}