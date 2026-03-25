import Link from "next/link";
import { Building2, Phone, Mail, MapPin, Globe, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Asset<span className="text-yellow-400">Rent</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
              แพลตฟอร์มค้นหาและเช่าอสังหาริมทรัพย์จาก NT ครอบคลุมพื้นที่ชลบุรีและพัทยา
              บริการดูแลครบวงจร โปร่งใส น่าเชื่อถือ
            </p>
            <div className="flex gap-3 mt-5">
              {[Globe, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-yellow-500 hover:text-gray-900 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">ลิงก์ด่วน</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "หน้าแรก", href: "/" },
                { label: "ทรัพย์สินทั้งหมด", href: "/properties" },
                { label: "เกี่ยวกับเรา", href: "/about" },
                { label: "ติดต่อเรา", href: "#contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-yellow-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">ติดต่อเรา</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-yellow-400 shrink-0" />
                <span>1888 (Call Center)</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 text-yellow-400 shrink-0" />
                <span>assetrent@ntplc.co.th</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-yellow-400 shrink-0" />
                <span>บริษัท โทรคมนาคมแห่งชาติ จำกัด (มหาชน)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} AssetRent. สงวนลิขสิทธิ์</span>
          <span>พัฒนาโดย NT Digital Solutions</span>
        </div>
      </div>
    </footer>
  );
}
