"use client";

import { useMemo } from "react";

export function Map() {
  const mapSrc = useMemo(
    () =>
      "https://yandex.ru/map-widget/v1/?um=constructor%3Ae2cc53a73912da47fffedb005cee63e53332c467817d480c5199afc65e297b66&source=constructor",
    []
  );

  return (
    <div className="w-full h-[350px] rounded-lg overflow-hidden">
      <iframe
        key="yandex-map"
        src={mapSrc}
        width="100%"
        height="350"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
