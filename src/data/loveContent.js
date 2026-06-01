import { Heart, Image, MessageCircleHeart, Smile, Sparkles, Star } from 'lucide-react';

export const reasons = [
  {
    icon: Smile,
    text: 'รอยยิ้มของเธอ ทำให้ผมมีความสุขในทุกๆ วัน',
  },
  {
    icon: Heart,
    text: 'ความใจดีของเธอ คือซอฟต์พาวเวอร์และอยู่ข้างๆ กันเสมอ',
  },
  {
    icon: Star,
    text: 'เป็นตัวของตัวเองอยู่กับเธอแล้วผมสบายใจที่สุด',
  },
];

export const heroPhoto = '/images/love-3.jpg';

export const memories = [
  {
    text: 'วันแรกๆ ที่ได้อยู่ใกล้กัน',
    image: '/images/love-1.jpg',
  },
  {
    text: 'วันพักผ่อนของเรา',
    image: '/images/love-2.jpg',
  },
  {
    text: 'โมเมนต์ดีๆ ที่จำไม่ลืม',
    image: '/images/love-4.jpg',
  },
  {
    text: 'ทุกวันคือความทรงจำดีๆ',
    image: '/images/love-5.jpg',
  },
];

export const cards = [
  {
    type: 'reasons',
    title: 'เหตุผลที่รักเธอ',
    icon: Heart,
  },
  {
    type: 'memories',
    title: 'ความทรงจำของเรา',
    icon: Heart,
  },
  {
    type: 'message',
    title: 'ข้อความจากใจ',
    icon: Heart,
  },
  {
    type: 'envelope',
    title: 'ความในใจของผม',
    icon: Heart,
  },
];

export const placeholderIcon = Image;
export const quoteIcon = MessageCircleHeart;
export const magicIcon = Sparkles;
