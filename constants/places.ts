export type Place = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  description: string;
};

export const PLACES: Place[] = [
  {
    id: "grand-palace",
    name: "พระบรมมหาราชวัง",
    latitude: 13.7500,
    longitude: 100.4916,
    description: "กรุงเทพมหานคร",
  },
  {
    id: "wat-arun",
    name: "วัดอรุณราชวราราม",
    latitude: 13.7437,
    longitude: 100.4893,
    description: "กรุงเทพมหานคร",
  },
  {
    id: "wat-pho",
    name: "วัดพระเชตุพนวิมลมังคลาราม (วัดโพธิ์)",
    latitude: 13.7467,
    longitude: 100.4892,
    description: "กรุงเทพมหานคร",
  },
  {
    id: "doi-suthep",
    name: "วัดพระธาตุดอยสุเทพราชวรวิหาร",
    latitude: 18.8048,
    longitude: 98.9217,
    description: "จังหวัดเชียงใหม่",
  },
  {
    id: "big-buddha",
    name: "พระพุทธมิ่งมงคลเอกนาคคีรี (พระใหญ่)",
    latitude: 7.8276,
    longitude: 98.3123,
    description: "จังหวัดภูเก็ต",
  },
  {
    id: "sanctuary-of-truth",
    name: "ปราสาทสัจธรรม",
    latitude: 12.7212,
    longitude: 100.9994,
    description: "จังหวัดชลบุรี",
  },
  {
    id: "erawan-falls",
    name: "น้ำตกเอราวัณ",
    latitude: 14.3635,
    longitude: 99.1384,
    description: "จังหวัดกาญจนบุรี",
  },
  {
    id: "wat-rong-khun",
    name: "วัดร่องขุ่น (วัดขาว)",
    latitude: 19.8242,
    longitude: 99.7634,
    description: "จังหวัดเชียงราย",
  },
  {
    id: "doi-inthanon",
    name: "ดอยอินทนนท์",
    latitude: 18.5885,
    longitude: 98.4866,
    description: "จังหวัดเชียงใหม่",
  },
  {
    id: "damnoen-saduak",
    name: "ตลาดน้ำดำเนินสะดวก",
    latitude: 13.5203,
    longitude: 99.9533,
    description: "จังหวัดราชบุรี",
  },
];

const latitudes = PLACES.map((place) => place.latitude);
const longitudes = PLACES.map((place) => place.longitude);
const minLat = Math.min(...latitudes);
const maxLat = Math.max(...latitudes);
const minLng = Math.min(...longitudes);
const maxLng = Math.max(...longitudes);

export const DEFAULT_REGION = {
  latitude: (minLat + maxLat) / 2,
  longitude: (minLng + maxLng) / 2,
  latitudeDelta: (maxLat - minLat) * 1.3,
  longitudeDelta: (maxLng - minLng) * 1.3,
};