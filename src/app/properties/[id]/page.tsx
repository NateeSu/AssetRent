import { notFound } from "next/navigation";
import Link from "next/link";
import { properties, statusColors, getMapUrl } from "@/data/properties";
import PropertyDetailClient from "./PropertyDetailClient";
import StaticMapImage from "@/components/StaticMapImage";
import { ChevronLeft, Building2 } from "lucide-react";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return properties.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const property = properties.find((p) => p.id === Number(id));
  if (!property) return {};
  return {
    title: `${property.address} | AssetRent`,
    description: `อสังหาริมทรัพย์ NT ${property.type} ที่ ${property.amp} จ.${property.city} พื้นที่ ${property.squareWa} ตร.ว.`,
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { id } = await params;
  const property = properties.find((p) => p.id === Number(id));
  if (!property) notFound();

  const { bg, text } = statusColors[property.status];
  const hasCoords = property.lat !== 0 && property.lng !== 0;
  const mapUrl = hasCoords ? getMapUrl(property.lat, property.lng) : null;

  const typeColor: Record<string, string> = {
    "ที่ดินกรรมสิทธิ์ NT1": "bg-blue-100 text-blue-700",
    "ที่ดินกรรมสิทธิ์ NT2 (TT&T)": "bg-purple-100 text-purple-700",
    "ที่ดิน NT2 เช่า/ขอใช้จากหน่วยงานอื่น": "bg-orange-100 text-orange-700",
  };

  const relatedProperties = properties
    .filter((p) => p.id !== property.id && p.amp === property.amp)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="hero-gradient pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-white/60 mb-4">
            <Link href="/" className="hover:text-white transition-colors">หน้าแรก</Link>
            <span>/</span>
            <Link href="/properties" className="hover:text-white transition-colors">ทรัพย์สินทั้งหมด</Link>
            <span>/</span>
            <span className="text-white truncate max-w-xs">{property.address}</span>
          </nav>
          <div className="flex items-start gap-3">
            <Link
              href="/properties"
              className="mt-1 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors shrink-0"
            >
              <ChevronLeft className="w-4 h-4 text-white" />
            </Link>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${bg} ${text}`}>
                  {property.status}
                </span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${typeColor[property.type] ?? "bg-gray-100 text-gray-700"}`}>
                  {property.type}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                {property.address}
              </h1>
              <p className="text-white/60 mt-1 text-sm">
                <Building2 className="w-4 h-4 inline mr-1" />
                {property.amp}, {property.city} · รหัส #{property.id}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Street View */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  ภาพ Street View
                </h2>
                {mapUrl && (
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-yellow-600 hover:text-yellow-700 font-medium"
                  >
                    เปิด Google Maps →
                  </a>
                )}
              </div>
              <div className="relative">
                {hasCoords ? (
                  <PropertyDetailClient property={property} />
                ) : (
                  <div className="h-64 flex flex-col items-center justify-center bg-gray-50 text-gray-400">
                    <Building2 className="w-12 h-12 mb-3 text-gray-200" />
                    <p className="text-sm font-medium">ไม่มีข้อมูลพิกัด GPS</p>
                    <p className="text-xs mt-1">ไม่สามารถแสดง Street View ได้</p>
                  </div>
                )}
              </div>
            </div>

            {/* Detail table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  ข้อมูลทรัพย์สิน
                </h2>
              </div>
              <div className="divide-y divide-gray-50">
                {[
                  { label: "รหัสทรัพย์สิน", value: `#${property.id}` },
                  { label: "ที่อยู่", value: property.address },
                  { label: "อำเภอ", value: property.amp },
                  { label: "จังหวัด", value: property.city },
                  {
                    label: "พื้นที่",
                    value: [
                      property.rai > 0 && `${property.rai} ไร่`,
                      property.work > 0 && `${property.work} งาน`,
                      property.squareWa > 0 && `${property.squareWa} ตารางวา`,
                    ]
                      .filter(Boolean)
                      .join(" ") || "-",
                  },
                  { label: "เลขที่โฉนด", value: property.landNo || "-" },
                  { label: "ประเภทที่ดิน", value: property.type },
                  { label: "ลักษณะทำเล", value: property.location },
                  { label: "สถานะ", value: property.status },
                  { label: "สังกัด", value: property.section || "-" },
                  ...(property.note && property.note !== "-"
                    ? [{ label: "หมายเหตุ", value: property.note }]
                    : []),
                  ...(hasCoords
                    ? [{ label: "พิกัด GPS", value: `${property.lat.toFixed(6)}, ${property.lng.toFixed(6)}` }]
                    : []),
                ].map(({ label, value }) => (
                  <div key={label} className="flex px-5 py-3">
                    <span className="w-36 text-xs font-medium text-gray-500 shrink-0">{label}</span>
                    <span className="text-sm text-gray-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sidebar */}
          <div className="space-y-5">
            {/* Rental CTA */}
            <PropertyDetailClient property={property} ctaOnly />

            {/* Map embed */}
            {hasCoords && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-5 py-4 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                    <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                    แผนที่
                  </h3>
                </div>
                <a
                  href={mapUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:opacity-90 transition-opacity"
                >
                  <StaticMapImage
                    lat={property.lat}
                    lng={property.lng}
                    apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""}
                  />
                </a>
              </div>
            )}

            {/* Related */}
            {relatedProperties.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <h3 className="font-semibold text-gray-900 text-sm mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full" />
                  ทรัพย์สินใกล้เคียง ({property.amp})
                </h3>
                <div className="space-y-3">
                  {relatedProperties.map((p) => (
                    <Link
                      key={p.id}
                      href={`/properties/${p.id}`}
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-yellow-50 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4 text-yellow-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-gray-800 truncate group-hover:text-yellow-700">
                          {p.address}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{p.squareWa} ตร.ว. · #{p.id}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
