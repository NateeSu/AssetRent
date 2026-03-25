export type PropertyStatus = 'ใช้งานเต็มพื้นที่' | 'ว่างหาประโยชน์' | 'ยกเลิกการใช้ที่ดิน';
export type PropertyType =
  | 'ที่ดินกรรมสิทธิ์ NT1'
  | 'ที่ดินกรรมสิทธิ์ NT2 (TT&T)'
  | 'ที่ดิน NT2 เช่า/ขอใช้จากหน่วยงานอื่น';
export type LocationType =
  | 'การค้า'
  | 'การค้าและที่อยู่อาศัย'
  | 'ที่อยู่อาศัย'
  | 'ยังไม่ได้ระบุ';

export interface Property {
  id: number;
  address: string;
  amp: string;
  city: string;
  rai: number;
  work: number;
  squareWa: number;
  lat: number;
  lng: number;
  landNo: string;
  status: PropertyStatus;
  type: PropertyType;
  location: LocationType;
  locationComment: string;
  note: string;
  section: string;
}

export const properties: Property[] = [
  {
    id: 8098,
    address: 'พัทยา (สุขฤดี) / ต.หนองปรือ',
    amp: 'บางละมุง',
    city: 'ชลบุรี',
    rai: 0,
    work: 0,
    squareWa: 14.4,
    lat: 12.94112449,
    lng: 100.8881705,
    landNo: 'ฉ.40552',
    status: 'ใช้งานเต็มพื้นที่',
    type: 'ที่ดินกรรมสิทธิ์ NT2 (TT&T)',
    location: 'การค้าและที่อยู่อาศัย',
    locationComment: '',
    note: 'TT&T',
    section: '(อป.2) (พย.) เมืองพัทยา',
  },
  {
    id: 8128,
    address: 'มาบปู / ต.หนองขาม',
    amp: 'ศรีราชา',
    city: 'ชลบุรี',
    rai: 0,
    work: 0,
    squareWa: 20,
    lat: 13.12478353,
    lng: 101.1630357,
    landNo: 'ฉ.27769',
    status: 'ใช้งานเต็มพื้นที่',
    type: 'ที่ดินกรรมสิทธิ์ NT2 (TT&T)',
    location: 'การค้าและที่อยู่อาศัย',
    locationComment: '',
    note: 'TT&T',
    section: '(อป.2) (พย.) เมืองพัทยา',
  },
  {
    id: 4919,
    address: 'บ่อทอง - บ่อทอง',
    amp: 'กิ่ง อ.บ่อทอง',
    city: 'ชลบุรี',
    rai: 1,
    work: 0,
    squareWa: 5,
    lat: 13.278336,
    lng: 101.439334,
    landNo: 'น.ส.3 เลขที่ 122',
    status: 'ว่างหาประโยชน์',
    type: 'ที่ดิน NT2 เช่า/ขอใช้จากหน่วยงานอื่น',
    location: 'ยังไม่ได้ระบุ',
    locationComment: '-',
    note: '-',
    section: '(อป.2) (ชบ.) ชลบุรี',
  },
  {
    id: 8104,
    address: 'พัทยา (เอเชีย) / ต.หนองปรือ',
    amp: 'บางละมุง',
    city: 'ชลบุรี',
    rai: 0,
    work: 0,
    squareWa: 19,
    lat: 12.9153429,
    lng: 100.863491,
    landNo: 'ฉ.35561',
    status: 'ใช้งานเต็มพื้นที่',
    type: 'ที่ดินกรรมสิทธิ์ NT2 (TT&T)',
    location: 'การค้าและที่อยู่อาศัย',
    locationComment: '',
    note: 'TT&T',
    section: '(อป.2) (พย.) เมืองพัทยา',
  },
  {
    id: 8117,
    address: 'นาเกลือ (หนองปลาไหล) / ต.หนองปลาไหล',
    amp: 'บางละมุง',
    city: 'ชลบุรี',
    rai: 0,
    work: 0,
    squareWa: 24,
    lat: 12.99082962,
    lng: 100.925388,
    landNo: 'ฉ.5207',
    status: 'ใช้งานเต็มพื้นที่',
    type: 'ที่ดินกรรมสิทธิ์ NT2 (TT&T)',
    location: 'การค้าและที่อยู่อาศัย',
    locationComment: '',
    note: 'TT&T',
    section: '(อป.2) (พย.) เมืองพัทยา',
  },
  {
    id: 536,
    address: '124 หมู่ 10 ถ.พัทยาใต้ ต.หนองปรือ อ.บางละมุง',
    amp: 'บางละมุง',
    city: 'ชลบุรี',
    rai: 9,
    work: 0,
    squareWa: 41,
    lat: 12.923279,
    lng: 100.88342,
    landNo: 'ฉ.11473',
    status: 'ใช้งานเต็มพื้นที่',
    type: 'ที่ดินกรรมสิทธิ์ NT1',
    location: 'การค้า',
    locationComment: '',
    note: 'ข้อมูลที่ดินอาจซ้ำซ้อนกับ สค.พัทยา เนื่องจากเป็นที่ดินแปลงโฉนดเดียวกัน',
    section: '(อป.2) (พย.) เมืองพัทยา',
  },
  {
    id: 537,
    address: 'Node สค.พัทยา สาขาชายหาด 183/44 ต.หนองปรือ',
    amp: 'บางละมุง',
    city: 'ชลบุรี',
    rai: 0,
    work: 0,
    squareWa: 15,
    lat: 12.9298788,
    lng: 100.8792977,
    landNo: 'ฉ.12009',
    status: 'ใช้งานเต็มพื้นที่',
    type: 'ที่ดินกรรมสิทธิ์ NT1',
    location: 'การค้าและที่อยู่อาศัย',
    locationComment: '',
    note: '',
    section: '(อป.2) (พย.) เมืองพัทยา',
  },
  {
    id: 1131,
    address: 'Node ชัยพรวิถี 49/41 ม.1 ต.หนองปรือ',
    amp: 'บางละมุง',
    city: 'ชลบุรี',
    rai: 0,
    work: 0,
    squareWa: 25,
    lat: 12.953384,
    lng: 100.92853,
    landNo: 'ฉ.1368',
    status: 'ใช้งานเต็มพื้นที่',
    type: 'ที่ดินกรรมสิทธิ์ NT1',
    location: 'ที่อยู่อาศัย',
    locationComment: '',
    note: '',
    section: '(อป.2) (พย.) เมืองพัทยา',
  },
  {
    id: 4955,
    address: 'เซ็นทรัลปาร์ค โครงการเซ็นทรัลปาร์ค4 หนองปรือ',
    amp: 'บางละมุง',
    city: 'ชลบุรี',
    rai: 0,
    work: 0,
    squareWa: 0,
    lat: 0,
    lng: 0,
    landNo: 'หนังสือ ลว.24 ก.พ.48',
    status: 'ยกเลิกการใช้ที่ดิน',
    type: 'ที่ดิน NT2 เช่า/ขอใช้จากหน่วยงานอื่น',
    location: 'ยังไม่ได้ระบุ',
    locationComment: '-',
    note: 'ฉ.94650',
    section: '(อป.2) (ฉบ.) แหลมฉบัง',
  },
  {
    id: 4939,
    address: 'เขาตะโล หมู่บ้านเอกมงคล 4 หนองปรือ',
    amp: 'บางละมุง',
    city: 'ชลบุรี',
    rai: 0,
    work: 0,
    squareWa: 2,
    lat: 12.909667,
    lng: 100.909641,
    landNo: 'ไม่มีเอกสาร',
    status: 'ใช้งานเต็มพื้นที่',
    type: 'ที่ดิน NT2 เช่า/ขอใช้จากหน่วยงานอื่น',
    location: 'ยังไม่ได้ระบุ',
    locationComment: '-',
    note: '-',
    section: '(อป.2) (พย.) เมืองพัทยา',
  },
];

export function getStreetViewUrl(lat: number, lng: number, width = 800, height = 450): string {
  if (!lat || !lng) return '';
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';
  if (apiKey) {
    return `https://maps.googleapis.com/maps/api/streetview?size=${width}x${height}&location=${lat},${lng}&fov=90&heading=235&pitch=10&key=${apiKey}`;
  }
  // Fallback: embed URL (no key required for iframe)
  return `https://www.google.com/maps/embed/v1/streetview?location=${lat},${lng}&key=AIzaSyD-demo`;
}

export function getMapUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}

export const statusColors: Record<PropertyStatus, { bg: string; text: string; dot: string }> = {
  'ใช้งานเต็มพื้นที่': { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500' },
  'ว่างหาประโยชน์': { bg: 'bg-yellow-100', text: 'text-yellow-700', dot: 'bg-yellow-500' },
  'ยกเลิกการใช้ที่ดิน': { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500' },
};
