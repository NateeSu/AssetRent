"use client";

import Link from "next/link";
import { MapPin, Maximize2, FileText, ArrowRight } from "lucide-react";
import { Property, statusColors } from "@/data/properties";

interface Props {
  property: Property;
}

const typeShort: Record<string, string> = {
  "ที่ดินกรรมสิทธิ์ NT1": "NT1",
  "ที่ดินกรรมสิทธิ์ NT2 (TT&T)": "NT2",
  "ที่ดิน NT2 เช่า/ขอใช้จากหน่วยงานอื่น": "NT2 เช่า",
};

export default function PropertyCard({ property }: Props) {
  const { bg, text, dot } = statusColors[property.status];
  const hasCoords = property.lat !== 0 && property.lng !== 0;
  const streetViewUrl = hasCoords
    ? `https://maps.googleapis.com/maps/api/streetview?size=600x300&location=${property.lat},${property.lng}&fov=90&pitch=10&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "DEMO"}`
    : null;

  return (
    <Link href={`/properties/${property.id}`} className="block">
      <div className="property-card bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:border-yellow-200 h-full flex flex-col">
        {/* Image / Street View Preview */}
        <div className="relative h-44 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          {hasCoords ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://maps.googleapis.com/maps/api/streetview?size=600x300&location=${property.lat},${property.lng}&fov=90&pitch=5&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""}`}
              alt={`Street view ${property.address}`}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                target.nextElementSibling?.classList.remove("hidden");
              }}
            />
          ) : null}
          {/* Fallback gradient */}
          <div className={`${hasCoords ? "hidden" : "flex"} absolute inset-0 items-center justify-center flex-col gap-2`}>
            <MapPin className="w-10 h-10 text-gray-300" />
            <span className="text-xs text-gray-400">ไม่มีพิกัด GPS</span>
          </div>
          {/* Type badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-gray-900/75 text-yellow-300 text-xs font-semibold px-2.5 py-1 rounded-lg backdrop-blur-sm">
              {typeShort[property.type] ?? property.type}
            </span>
          </div>
          {/* ID badge */}
          <div className="absolute top-3 right-3">
            <span className="bg-white/90 text-gray-600 text-xs font-medium px-2 py-1 rounded-lg backdrop-blur-sm">
              #{property.id}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          {/* Status */}
          <div className="flex items-center gap-1.5 mb-3">
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${bg} ${text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
              {property.status}
            </span>
          </div>

          {/* Address */}
          <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2 mb-2">
            {property.address}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
            <MapPin className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
            <span>{property.amp}, {property.city}</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-yellow-50 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-yellow-700 mb-1">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>
              <p className="text-xs text-gray-500">พื้นที่</p>
              <p className="text-sm font-bold text-gray-800">
                {property.rai > 0 ? `${property.rai} ไร่ ` : ""}
                {property.squareWa > 0 ? `${property.squareWa} ตร.ว.` : "-"}
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-gray-500 mb-1">
                <FileText className="w-3.5 h-3.5" />
              </div>
              <p className="text-xs text-gray-500">โฉนด</p>
              <p className="text-xs font-semibold text-gray-700 truncate">
                {property.landNo || "-"}
              </p>
            </div>
          </div>

          {/* Location type */}
          <div className="mt-auto flex items-center justify-between">
            <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
              {property.location}
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-yellow-600 group-hover:gap-2 transition-all">
              ดูรายละเอียด <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
