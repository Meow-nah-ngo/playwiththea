"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import InteractiveAvatar from "@/components/avatar/InteractiveAvatar";

const GREETINGS = [
  "Hello!",
  "สวัสดี!",
  "こんにちは!",
  "你好!",
  "안녕하세요!",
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

      <main className="flex flex-col items-center justify-center w-full max-w-4xl flex-1 px-6 text-center mt-6 mb-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-tight">
          Welcome to{" "}
          <span className="text-primary font-playfair font-medium italic">
            playwiththea!
          </span>
        </h1>

        <div className="w-full max-w-[460px] sm:max-w-[500px] my-3">
          <InteractiveAvatar thoughtText={displayText} />
        </div>

      </main>
    </div>
  );
}