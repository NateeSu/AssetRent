"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X, Building2 } from "lucide-react";
import { properties, PropertyStatus, LocationType } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";

const statusOptions: (PropertyStatus | "ทั้งหมด")[] = [
  "ทั้งหมด",
  "ว่างหาประโยชน์",
  "ใช้งานเต็มพื้นที่",
  "ยกเลิกการใช้ที่ดิน",
];

const locationOptions: (LocationType | "ทั้งหมด")[] = [
  "ทั้งหมด",
  "การค้า",
  "การค้าและที่อยู่อาศัย",
  "ที่อยู่อาศัย",
  "ยังไม่ได้ระบุ",
];

export default function PropertiesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<PropertyStatus | "ทั้งหมด">("ทั้งหมด");
  const [locationFilter, setLocationFilter] = useState<LocationType | "ทั้งหมด">("ทั้งหมด");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const matchSearch =
        !search ||
        p.address.toLowerCase().includes(search.toLowerCase()) ||
        p.amp.toLowerCase().includes(search.toLowerCase()) ||
        p.city.toLowerCase().includes(search.toLowerCase()) ||
        String(p.id).includes(search);

      const matchStatus = statusFilter === "ทั้งหมด" || p.status === statusFilter;
      const matchLocation = locationFilter === "ทั้งหมด" || p.location === locationFilter;

      return matchSearch && matchStatus && matchLocation;
    });
  }, [search, statusFilter, locationFilter]);

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("ทั้งหมด");
    setLocationFilter("ทั้งหมด");
  };

  const hasFilters = search || statusFilter !== "ทั้งหมด" || locationFilter !== "ทั้งหมด";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page header */}
      <div className="hero-gradient pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="w-6 h-6 text-yellow-400" />
            <span className="text-yellow-300 text-sm font-medium uppercase tracking-wide">
              รายการทรัพย์สิน
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            อสังหาริมทรัพย์ทั้งหมด
          </h1>
          <p className="text-white/60">
            พบ {properties.length} รายการ ครอบคลุมพัทยาและชลบุรี
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filter bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ค้นหาชื่อ ที่อยู่ อำเภอ รหัสทรัพย์สิน..."
                className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`md:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                showFilters
                  ? "border-yellow-400 bg-yellow-50 text-yellow-700"
                  : "border-gray-200 text-gray-600"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              ตัวกรอง
            </button>

            {/* Desktop filters */}
            <div className="hidden md:flex gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as PropertyStatus | "ทั้งหมด")}
                className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white text-gray-700 min-w-[160px]"
              >
                {statusOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value as LocationType | "ทั้งหมด")}
                className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-gray-50 focus:bg-white text-gray-700 min-w-[180px]"
              >
                {locationOptions.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile filters expanded */}
          {showFilters && (
            <div className="md:hidden flex gap-3 mt-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as PropertyStatus | "ทั้งหมด")}
                className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-gray-50"
              >
                {statusOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value as LocationType | "ทั้งหมด")}
                className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-gray-50"
              >
                {locationOptions.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Results info */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-gray-500">
            แสดง{" "}
            <span className="font-semibold text-gray-800">{filtered.length}</span>{" "}
            จาก {properties.length} รายการ
          </p>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 font-medium"
            >
              <X className="w-4 h-4" />
              ล้างตัวกรอง
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              ไม่พบทรัพย์สิน
            </h3>
            <p className="text-sm text-gray-400 mb-6">
              ลองปรับเงื่อนไขการค้นหาหรือล้างตัวกรอง
            </p>
            <button
              onClick={clearFilters}
              className="btn-gold px-6 py-2.5 rounded-xl text-sm font-semibold"
            >
              ล้างตัวกรอง
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
