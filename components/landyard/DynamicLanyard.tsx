"use client";

import { useEffect, useState } from "react";
import Lanyard from "./Lanyard";
import { generateCardImages, LanyardCardData } from "./renderCardTexture";

interface DynamicLanyardProps {
  cardData: LanyardCardData;
  strapColor?: string;
  strapImage?: string;
  metal?: "silver" | "gold" | "graphite";
  finish?: "glossy" | "matte" | "holographic" | "metallic";
  anchor?: "left" | "center" | "right";
  size?: number;
  strapLength?: number;
  breeze?: number;
  gravity?: number;
}

export default function DynamicLanyard({
  cardData,
  strapColor = "#93a3bc",
  strapImage,
  metal = "silver",
  finish = "glossy",
  anchor = "left",
  size = 0.58,
  strapLength = 0.48,
  breeze = 0.4,
  gravity = 1,
}: DynamicLanyardProps) {
  const [textures, setTextures] = useState<{
    frontUrl?: string;
    backUrl?: string;
  }>({});

  const serializedData = JSON.stringify(cardData);

  useEffect(() => {
    let active = true;
    const parsedData: LanyardCardData = JSON.parse(serializedData);

    generateCardImages(parsedData).then((res) => {
      if (active) setTextures(res);
    });

    return () => {
      active = false;
    };
  }, [serializedData]);

  return (
    <Lanyard
      frontImage={textures.frontUrl}
      backImage={textures.backUrl}
      strapImage={strapImage}
      strapColor={strapColor}
      metal={metal}
      finish={finish}
      anchor={anchor}
      cornerRadius={0.28}
      size={size}
      strapLength={strapLength}
      gravity={gravity}
      damping={0.5}
      elasticity={0.5}
      breeze={breeze}
      interactive={true}
      intro={true}
    />
  );
}