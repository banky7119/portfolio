"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";


// ...existing code...
interface TypedTextProps {
  strings: string[];
  className?: string;
  typeSpeed?: number;
  backSpeed?: number;
  loop?: boolean;
}

export default function TypedText({
  strings,
  className,
  typeSpeed = 50,
  backSpeed = 30,
  loop = true,
}: TypedTextProps) {
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!elRef.current) return;

    const typed = new Typed(elRef.current, {
      strings,
      typeSpeed,
      backSpeed,
      loop,
    });

    return () => {
      typed.destroy();
    };
  }, [strings, typeSpeed, backSpeed, loop]);

  return <span ref={elRef} className={className} />;
}