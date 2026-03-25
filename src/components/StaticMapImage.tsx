"use client";

import { MapPin } from "lucide-react";

interface Props {
  lat: number;
  lng: number;
  apiKey: string;
}

export default function StaticMapImage({ lat, lng, apiKey }: Props) {
  return (
    <div className="relative h-48 bg-gray-100 overflow-hidden">
      {apiKey ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=15&size=600x400&maptype=roadmap&markers=color:yellow%7C${lat},${lng}&key=${apiKey}`}
          alt="map"
          className="w-full h-full object-cover"
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.style.display = "none";
            el.nextElementSibling?.classList.remove("hidden");
          }}
        />
      ) : null}
      <div className={`${apiKey ? "hidden" : "flex"} absolute inset-0 items-center justify-center flex-col gap-2 text-gray-400`}>
        <MapPin className="w-10 h-10 text-gray-200" />
        <span className="text-sm">ดูแผนที่</span>
      </div>
      <div className="absolute inset-0 flex items-end p-3 pointer-events-none">
        <span className="bg-white/90 text-gray-700 text-xs font-medium px-2.5 py-1.5 rounded-lg backdrop-blur-sm">
          คลิกเพื่อเปิด Google Maps
        </span>
      </div>
    </div>
  );
}
