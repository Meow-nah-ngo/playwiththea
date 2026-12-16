"use client";

import { useEffect, useRef, useState } from "react";

interface FadeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
}

export function FadeImage({
  src,
  alt = "",
  className = "",
  wrapperClassName = "w-full h-full",
  ...props
}: FadeImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setLoaded(false);
    // กรณีรูปอยู่ใน Cache ของเบราว์เซอร์อยู่แล้ว ให้แสดงผลทันทีไม่ค้าง
    if (imgRef.current && imgRef.current.complete) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {/* พื้นหลังกระดาษครีมพาสเทลกระพริบเบาๆ ระหว่างรอโหลดรูป */}
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#efe8dc]/80 animate-pulse"
        />
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`transition-opacity duration-500 ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        } ${className}`}
        {...props}
      />
    </div>
  );
}