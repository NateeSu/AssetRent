"use client";

import { useState } from "react";
import { MapPin, Eye, FileText, ChevronRight } from "lucide-react";
import { Property } from "@/data/properties";
import RentalModal from "@/components/RentalModal";

interface Props {
  property: Property;
  ctaOnly?: boolean;
}

export default function PropertyDetailClient({ property, ctaOnly }: Props) {
  const [showModal, setShowModal] = useState(false);
  const [streetViewError, setStreetViewError] = useState(false);
  const [showSV, setShowSV] = useState(false);

  const hasCoords = property.lat !== 0 && property.lng !== 0;
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
  const svUrl = `https://maps.googleapis.com/maps/api/streetview?size=800x450&location=${property.lat},${property.lng}&fov=90&pitch=5&key=${apiKey}`;
  const svEmbedUrl = `https://www.google.com/maps/embed/v1/streetview?location=${property.lat},${property.lng}&heading=210&pitch=10&fov=90&key=${apiKey}`;

  if (ctaOnly) {
    return (
      <>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 px-5 py-5">
            <p className="text-yellow-900/70 text-xs font-medium mb-1">สนใจเช่าทรัพย์สินนี้?</p>
            <p className="text-yellow-900 font-bold text-lg leading-tight">
              {property.address}
            </p>
          </div>
          <div className="p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4 text-yellow-500 shrink-0" />
              <span>{property.amp}, {property.city}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FileText className="w-4 h-4 text-yellow-500 shrink-0" />
              <span>{property.type}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Eye className="w-4 h-4 text-yellow-500 shrink-0" />
              <span>
                {property.rai > 0 ? `${property.rai} ไร่ ` : ""}
                {property.squareWa > 0 ? `${property.squareWa} ตร.ว.` : "-"}
              </span>
            </div>
            <div className="pt-2">
              <button
                onClick={() => setShowModal(true)}
                className="btn-gold w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
              >
                ส่งคำขอเช่า <ChevronRight className="w-4 h-4" />
              </button>
              <p className="text-xs text-gray-400 text-center mt-2">
                ไม่มีค่าใช้จ่าย · ทีมงานติดต่อกลับภายใน 1-3 วัน
              </p>
            </div>
          </div>
        </div>

        {showModal && (
          <RentalModal property={property} onClose={() => setShowModal(false)} />
        )}
      </>
    );
  }

  // Street View panel
  return (
    <>
      <div className="relative">
        {hasCoords && !streetViewError ? (
          <>
            {/* Static image preview */}
            {!showSV && (
              <div className="relative h-72 sm:h-80 bg-gray-100 overflow-hidden">
                {apiKey ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={svUrl}
                    alt="Street view"
                    className="w-full h-full object-cover"
                    onError={() => setStreetViewError(true)}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-gray-100 to-gray-200 gap-3">
                    <MapPin className="w-12 h-12 text-gray-300" />
                    <div className="text-center">
                      <p className="text-sm font-medium text-gray-500">
                        พิกัด: {property.lat.toFixed(5)}, {property.lng.toFixed(5)}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        กรุณาตั้งค่า NEXT_PUBLIC_GOOGLE_MAPS_API_KEY เพื่อดู Street View
                      </p>
                    </div>
                  </div>
                )}
                <button
                  onClick={() => setShowSV(true)}
                  className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-gray-700 text-xs font-semibold px-4 py-2 rounded-xl backdrop-blur-sm shadow-md flex items-center gap-2 transition-all hover:shadow-lg"
                >
                  <Eye className="w-4 h-4 text-yellow-500" />
                  ดู 360° Street View
                </button>
                <div className="absolute top-4 left-4 bg-gray-900/60 text-white text-xs font-medium px-3 py-1.5 rounded-lg backdrop-blur-sm flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-yellow-400" />
                  Google Street View
                </div>
              </div>
            )}

            {/* Interactive iframe */}
            {showSV && (
              <div className="relative h-72 sm:h-80">
                {apiKey ? (
                  <iframe
                    src={svEmbedUrl}
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    title="Street View"
                  />
                ) : (
                  <iframe
                    src={`https://www.google.com/maps?q=${property.lat},${property.lng}&output=embed`}
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    title="Google Map"
                  />
                )}
                <button
                  onClick={() => setShowSV(false)}
                  className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-gray-700 text-xs font-semibold px-4 py-2 rounded-xl backdrop-blur-sm shadow-md transition-all"
                >
                  ← กลับภาพนิ่ง
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="h-64 flex flex-col items-center justify-center bg-gray-50 text-gray-400">
            <MapPin className="w-12 h-12 mb-3 text-gray-200" />
            <p className="text-sm font-medium">ไม่สามารถโหลด Street View ได้</p>
            <p className="text-xs mt-1">ตรวจสอบ API Key หรือพิกัดของทรัพย์สิน</p>
          </div>
        )}
      </div>
    </>
  );
}
