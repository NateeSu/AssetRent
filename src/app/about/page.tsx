import Link from "next/link";
import { Shield, Building2, MapPin, Phone, Mail, ChevronRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="hero-gradient pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">เกี่ยวกับเรา</h1>
          <p className="text-white/70 text-lg">
            AssetRent คือแพลตฟอร์มบริหารและให้เช่าอสังหาริมทรัพย์ของ
            บริษัท โทรคมนาคมแห่งชาติ จำกัด (มหาชน) หรือ NT
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {/* Mission */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-yellow-400 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </span>
            พันธกิจของเรา
          </h2>
          <p className="text-gray-600 leading-relaxed">
            เราต้องการเปิดโอกาสให้ผู้ประกอบการและประชาชนทั่วไปสามารถเข้าถึงทรัพย์สินของ NT
            ได้อย่างโปร่งใส สะดวก และรวดเร็ว ผ่านแพลตฟอร์มออนไลน์ที่ทันสมัย
            พร้อมข้อมูลครบถ้วนและภาพถ่ายสถานที่จริง
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            { icon: Building2, title: "ทรัพย์สิน NT", desc: "อสังหาริมทรัพย์ที่ดีของ NT ในหลายทำเลทั่วชลบุรีและพัทยา" },
            { icon: MapPin, title: "ข้อมูลพิกัดแม่นยำ", desc: "ทุกรายการมีพิกัด GPS และภาพ Street View จากสถานที่จริง" },
            { icon: Shield, title: "ปลอดภัยน่าเชื่อถือ", desc: "เอกสารสิทธิ์ครบ รับรองโดย NT บริษัทรัฐวิสาหกิจแห่งชาติ" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center">
              <div className="w-12 h-12 rounded-2xl bg-yellow-50 flex items-center justify-center mx-auto mb-4">
                <Icon className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500">{desc}</p>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100" id="contact">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-yellow-400 flex items-center justify-center">
              <Phone className="w-4 h-4 text-white" />
            </span>
            ติดต่อเรา
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { icon: Phone, label: "Call Center", value: "1888", sub: "จันทร์-ศุกร์ 8:00-18:00 น." },
              { icon: Mail, label: "อีเมล", value: "assetrent@ntplc.co.th", sub: "ตอบกลับภายใน 1 วันทำการ" },
            ].map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="flex items-start gap-4 p-4 rounded-xl bg-yellow-50">
                <div className="w-10 h-10 rounded-xl bg-yellow-400 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{label}</p>
                  <p className="font-bold text-gray-900">{value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/properties"
            className="btn-gold inline-flex items-center gap-2 px-10 py-4 rounded-2xl text-sm font-bold"
          >
            ดูทรัพย์สินทั้งหมด <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
