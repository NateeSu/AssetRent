import Link from "next/link";
import {
  Building2,
  MapPin,
  TrendingUp,
  Shield,
  ChevronRight,
  Search,
  Star,
} from "lucide-react";
import { properties } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";

const stats = [
  { label: "ทรัพย์สินทั้งหมด", value: "10+", icon: Building2 },
  { label: "จังหวัดที่ให้บริการ", value: "1", icon: MapPin },
  { label: "ผู้เช่าที่พึงพอใจ", value: "200+", icon: Star },
  { label: "ปีประสบการณ์", value: "20+", icon: TrendingUp },
];

const features = [
  {
    icon: Shield,
    title: "น่าเชื่อถือและปลอดภัย",
    desc: "ทรัพย์สินของ NT รับรองโดยรัฐบาล เอกสารสิทธิ์ครบถ้วน โปร่งใส",
  },
  {
    icon: MapPin,
    title: "ดูพิกัดจริงผ่าน Street View",
    desc: "ชมภาพถ่ายจาก Google Street View เห็นสภาพแวดล้อมจริงก่อนตัดสินใจ",
  },
  {
    icon: Building2,
    title: "สมัครเช่าออนไลน์ได้ทันที",
    desc: "กรอกคำขอเช่าผ่านเว็บ ประหยัดเวลา ไม่ต้องเดินทาง",
  },
];

export default function HomePage() {
  const available = properties.filter((p) => p.status === "ว่างหาประโยชน์");
  const featured = properties.slice(0, 6);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="hero-gradient min-h-[92vh] flex items-center relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-yellow-400/5 pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-yellow-400/5 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="max-w-3xl">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              <span className="text-yellow-300 text-sm font-medium">
                NT อสังหาริมทรัพย์ เปิดให้เช่าแล้ววันนี้
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              ค้นหา{" "}
              <span className="gradient-text">ทรัพย์สิน</span>
              <br />
              ที่ใช่สำหรับคุณ
            </h1>
            <p className="text-lg text-white/70 mb-10 max-w-xl leading-relaxed">
              อสังหาริมทรัพย์คุณภาพจาก NT ครอบคลุมพัทยาและชลบุรี
              ดูพิกัดจริง สมัครเช่าออนไลน์ได้ทันที ไม่มีค่านายหน้า
            </p>

            {/* Search bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="ค้นหาทำเลที่ตั้ง เช่น พัทยา, บางละมุง..."
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-gray-800 placeholder:text-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-xl"
                  readOnly
                />
              </div>
              <Link
                href="/properties"
                className="btn-gold px-8 py-4 rounded-2xl text-sm font-bold whitespace-nowrap flex items-center gap-2"
              >
                ค้นหา <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quick filters */}
            <div className="flex flex-wrap gap-2">
              {["ทั้งหมด", "ว่างให้เช่า", "การค้า", "ที่อยู่อาศัย", "ชลบุรี"].map(
                (tag) => (
                  <Link
                    key={tag}
                    href={`/properties${tag !== "ทั้งหมด" ? `?filter=${encodeURIComponent(tag)}` : ""}`}
                    className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-yellow-400/20 border border-white/20 hover:border-yellow-400/50 text-white text-xs font-medium transition-all"
                  >
                    {tag}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" className="fill-gray-50 w-full">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
          </svg>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="bg-white rounded-2xl shadow-md p-5 flex items-center gap-4 border border-gray-100"
            >
              <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
                <p className="text-xs text-gray-500 leading-tight">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            ทำไมต้องเลือก{" "}
            <span className="gradient-text">AssetRent</span>
          </h2>
          <p className="text-gray-500 max-w-md mx-auto">
            บริการครบวงจร โปร่งใส เชื่อถือได้ จาก NT บริษัทโทรคมนาคมแห่งชาติ
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md hover:border-yellow-200 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-lg shadow-yellow-200">
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Available Properties ──────────────────────── */}
      {available.length > 0 && (
        <section className="bg-yellow-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-yellow-600 text-sm font-semibold uppercase tracking-wide">
                  พร้อมให้เช่า
                </span>
                <h2 className="text-2xl font-bold text-gray-900 mt-1">
                  ทรัพย์สินว่างให้เช่า
                </h2>
              </div>
              <Link
                href="/properties?filter=ว่างหาประโยชน์"
                className="flex items-center gap-1.5 text-sm font-semibold text-yellow-600 hover:text-yellow-700"
              >
                ดูทั้งหมด <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {available.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Featured ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-yellow-600 text-sm font-semibold uppercase tracking-wide">
              ทรัพย์สินแนะนำ
            </span>
            <h2 className="text-2xl font-bold text-gray-900 mt-1">
              รายการทรัพย์สินทั้งหมด
            </h2>
          </div>
          <Link
            href="/properties"
            className="flex items-center gap-1.5 text-sm font-semibold text-yellow-600 hover:text-yellow-700"
          >
            ดูทั้งหมด <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/properties"
            className="btn-gold inline-flex items-center gap-2 px-10 py-3.5 rounded-2xl text-sm font-bold"
          >
            ดูทรัพย์สินทั้งหมด <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="hero-gradient py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            พร้อมเริ่มต้นแล้วใช่ไหม?
          </h2>
          <p className="text-white/70 mb-8">
            สมัครเช่าออนไลน์ ง่าย เร็ว ปลอดภัย ไม่ต้องเดินทาง
          </p>
          <Link
            href="/properties"
            className="btn-gold inline-flex items-center gap-2 px-10 py-4 rounded-2xl text-base font-bold"
          >
            เริ่มค้นหาทรัพย์สิน <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
