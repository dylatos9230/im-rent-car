
import { Car, MerchantStats } from './types';

export const CITIES = ['呼和浩特', '包头', '鄂尔多斯', '赤峰', '呼伦贝尔', '南京'];

export interface Station {
  id: string;
  name: string;
  address: string;
  distance: string;
  tags: string[];
  type: 'airport' | 'train' | 'store' | 'self';
  openTime: string;
  coordinate: { x: number, y: number }; // Percentage for mock map positioning
}

export const STATIONS: Station[] = [
  {
    id: 's1',
    name: '文德路地铁站中圣南街自助点',
    address: '江苏省南京市浦口区文德路与中圣南街交叉口向东500米停车场（中圣南街12号）',
    distance: '617m',
    tags: ['自助点', '24h'],
    type: 'self',
    openTime: '09:00-20:00',
    coordinate: { x: 50, y: 55 }
  },
  {
    id: 's2',
    name: '南京禄口机场T2服务点',
    address: '南京市江宁区禄口国际机场T2航站楼P2停车场',
    distance: '25km',
    tags: ['24h自动取还', '信用免押'],
    type: 'airport',
    openTime: '24小时',
    coordinate: { x: 80, y: 30 }
  },
  {
    id: 's3',
    name: '南京南站服务点',
    address: '南京市雨花台区玉兰路98号',
    distance: '12km',
    tags: ['服务点'],
    type: 'train',
    openTime: '08:00-22:00',
    coordinate: { x: 20, y: 70 }
  },
  {
    id: 's4',
    name: '新街口中心门店',
    address: '南京市秦淮区中山东路18号',
    distance: '5km',
    tags: ['门店', '送车上门'],
    type: 'store',
    openTime: '09:00-19:00',
    coordinate: { x: 60, y: 20 }
  }
];

export const CARS: Car[] = [
  {
    id: '1',
    brand: '丰田',
    model: '普拉多 4.0L',
    type: '越野车',
    pricePerDay: 800,
    seats: 7,
    image: 'https://picsum.photos/400/250?random=1',
    location: '呼和浩特',
    merchantName: '草原骑士租车',
    rating: 4.8,
    isAvailable: true,
    licensePlate: '蒙A·88888'
  },
  {
    id: '2',
    brand: '长城',
    model: '坦克 300 边境版',
    type: 'SUV',
    pricePerDay: 550,
    seats: 5,
    image: 'https://picsum.photos/400/250?random=2',
    location: '呼和浩特',
    merchantName: '草原骑士租车',
    rating: 4.9,
    isAvailable: true,
    licensePlate: '蒙A·T1234'
  },
  {
    id: '3',
    brand: '别克',
    model: 'GL8 Avenir',
    type: '商务车',
    pricePerDay: 600,
    seats: 7,
    image: 'https://picsum.photos/400/250?random=3',
    location: '包头',
    merchantName: '包头城市出行',
    rating: 4.7,
    isAvailable: true,
    licensePlate: '蒙B·C5678'
  },
  {
    id: '4',
    brand: '大众',
    model: '帕萨特',
    type: '轿车',
    pricePerDay: 300,
    seats: 5,
    image: 'https://picsum.photos/400/250?random=4',
    location: '鄂尔多斯',
    merchantName: '鄂尔多斯通达',
    rating: 4.5,
    isAvailable: false,
    licensePlate: '蒙K·D9012'
  },
  {
    id: '5',
    brand: '福特',
    model: 'F-150 猛禽',
    type: '越野车',
    pricePerDay: 1200,
    seats: 5,
    image: 'https://picsum.photos/400/250?random=5',
    location: '呼伦贝尔',
    merchantName: '北疆之星租车',
    rating: 5.0,
    isAvailable: true,
    licensePlate: '蒙E·34567'
  },
];

export const MERCHANT_STATS: MerchantStats = {
  revenue: [
    { name: '周一', value: 4000 },
    { name: '周二', value: 3000 },
    { name: '周三', value: 5000 },
    { name: '周四', value: 2780 },
    { name: '周五', value: 6890 },
    { name: '周六', value: 8390 },
    { name: '周日', value: 7490 },
  ],
  totalOrders: 142,
  activeCars: 28,
  rating: 4.8
};
