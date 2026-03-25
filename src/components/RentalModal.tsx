"use client";

import { useState } from "react";
import { X, CheckCircle, User, Phone, Mail, MessageSquare, Calendar, Building2 } from "lucide-react";
import { Property } from "@/data/properties";

interface Props {
  property: Property;
  onClose: () => void;
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  company: string;
  purpose: string;
  startDate: string;
  duration: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  phone: "",
  email: "",
  company: "",
  purpose: "การค้า",
  startDate: "",
  duration: "1 ปี",
  message: "",
};

export default function RentalModal({ property, onClose }: Props) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "กรุณากรอกชื่อ-นามสกุล";
    if (!form.phone.trim()) e.phone = "กรุณากรอกเบอร์โทรศัพท์";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "รูปแบบอีเมลไม่ถูกต้อง";
    if (!form.startDate) e.startDate = "กรุณาเลือกวันที่เริ่มต้น";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const set = (key: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-2.5 rounded-xl border text-sm transition-colors ${
      errors[field]
        ? "border-red-300 bg-red-50"
        : "border-gray-200 bg-gray-50 focus:bg-white"
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-backdrop absolute inset-0" onClick={onClose} />
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="hero-gradient px-6 py-5 shrink-0">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-yellow-300 text-xs font-medium uppercase tracking-wide mb-1">
                คำขอเช่าพื้นที่
              </p>
              <h2 className="text-white font-bold text-lg leading-tight line-clamp-2">
                {property.address}
              </h2>
              <p className="text-white/60 text-sm mt-1">
                {property.amp}, {property.city} · #{property.id}
              </p>
            </div>
            <button
              onClick={onClose}
              className="ml-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {submitted ? (
          /* Success state */
          <div className="flex-1 flex flex-col items-center justify-center py-16 px-8 text-center">
            <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-5">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              ส่งคำขอสำเร็จ!
            </h3>
            <p className="text-sm text-gray-500 mb-2">
              เราได้รับคำขอเช่าของคุณแล้ว ทีมงานจะติดต่อกลับภายใน 1-3 วันทำการ
            </p>
            <p className="text-xs text-gray-400 mb-8">
              หมายเลขอ้างอิง:{" "}
              <span className="font-mono font-semibold text-gray-700">
                AR-{property.id}-{Date.now().toString().slice(-6)}
              </span>
            </p>
            <button
              onClick={onClose}
              className="btn-gold px-8 py-3 rounded-xl text-sm font-bold"
            >
              ปิดหน้าต่าง
            </button>
          </div>
        ) : (
          /* Form */
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
            <div className="px-6 py-5 space-y-4">
              {/* Name */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-1.5">
                  <User className="w-3.5 h-3.5" />
                  ชื่อ-นามสกุล <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="กรอกชื่อ-นามสกุล"
                  className={inputClass("name")}
                />
                {errors.name && (
                  <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                )}
              </div>

              {/* Phone + Email */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    โทรศัพท์ <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="08X-XXX-XXXX"
                    className={inputClass("phone")}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    อีเมล
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="email@example.com"
                    className={inputClass("email")}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Company */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  บริษัท / องค์กร
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={set("company")}
                  placeholder="ชื่อบริษัทหรือองค์กร (ถ้ามี)"
                  className={inputClass("company")}
                />
              </div>

              {/* Purpose + Duration */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-1.5 block">
                    วัตถุประสงค์
                  </label>
                  <select
                    value={form.purpose}
                    onChange={set("purpose")}
                    className={inputClass("purpose")}
                  >
                    <option>การค้า</option>
                    <option>ที่อยู่อาศัย</option>
                    <option>โกดัง/คลังสินค้า</option>
                    <option>สำนักงาน</option>
                    <option>อื่นๆ</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 mb-1.5 block">
                    ระยะเวลาเช่า
                  </label>
                  <select
                    value={form.duration}
                    onChange={set("duration")}
                    className={inputClass("duration")}
                  >
                    <option>1 ปี</option>
                    <option>2 ปี</option>
                    <option>3 ปี</option>
                    <option>5 ปี</option>
                    <option>มากกว่า 5 ปี</option>
                  </select>
                </div>
              </div>

              {/* Start date */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  วันที่เริ่มต้นเช่า <span className="text-red-400">*</span>
                </label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={set("startDate")}
                  min={new Date().toISOString().split("T")[0]}
                  className={inputClass("startDate")}
                />
                {errors.startDate && (
                  <p className="text-xs text-red-500 mt-1">{errors.startDate}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-1.5">
                  <MessageSquare className="w-3.5 h-3.5" />
                  รายละเอียดเพิ่มเติม
                </label>
                <textarea
                  value={form.message}
                  onChange={set("message")}
                  rows={3}
                  placeholder="ระบุรายละเอียดการใช้งาน ความต้องการพิเศษ หรือข้อสอบถาม..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white text-sm resize-none"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 pb-6 pt-2 shrink-0 border-t border-gray-100 bg-white">
              <p className="text-xs text-gray-400 mb-4">
                เมื่อส่งคำขอแล้ว ทีมงาน NT จะติดต่อกลับเพื่อยืนยันรายละเอียดและเงื่อนไขการเช่า
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 btn-gold py-3 rounded-xl text-sm font-bold disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      กำลังส่ง...
                    </span>
                  ) : (
                    "ส่งคำขอเช่า"
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
