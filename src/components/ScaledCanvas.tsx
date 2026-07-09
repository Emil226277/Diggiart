"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeRenderer, type ThemeRendererProps } from "@/components/ThemeRenderer";
import { DESKTOP_CANVAS_WIDTH } from "@/lib/canvas";

/**
 * Builder canvas-ı sabit (1440px) dizayn genişliyi üzərində qurulur; hər
 * elementin x/y/en/boy dəyəri bu genişliyə görə piksel cinsindən saxlanılır.
 * Real ekranda (xüsusilə mobil) məzmunun daşmaması üçün bütün canvas-ı
 * dizayn nisbətini qoruyaraq mövcud konteyner genişliyinə görə miqyaslayır.
 */
export function ScaledCanvas(props: Omit<ThemeRendererProps, "device">) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [naturalHeight, setNaturalHeight] = useState(0);

  useEffect(() => {
    function measure() {
      const containerWidth = containerRef.current?.offsetWidth ?? DESKTOP_CANVAS_WIDTH;
      setScale(Math.min(1, containerWidth / DESKTOP_CANVAS_WIDTH));
      setNaturalHeight(innerRef.current?.offsetHeight ?? 0);
    }

    measure();
    const resizeObserver = new ResizeObserver(measure);
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    window.addEventListener("resize", measure);

    // Şəkil/video kimi asinxron yüklənən məzmun ilkin ölçünü dəyişə bilər.
    const settleTimer = window.setTimeout(measure, 400);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(settleTimer);
    };
  }, [props.schema]);

  return (
    <div ref={containerRef} style={{ width: "100%", overflow: "hidden" }}>
      <div style={{ height: naturalHeight * scale || undefined }}>
        <div
          ref={innerRef}
          style={{
            width: DESKTOP_CANVAS_WIDTH,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <ThemeRenderer {...props} device="desktop" />
        </div>
      </div>
    </div>
  );
}
