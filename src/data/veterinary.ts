export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  experience: number;
  price: number;
  available: boolean;
  image: string;
  about: string;
}

export interface ChatMessage {
  id: number;
  sender: 'user' | 'doctor' | 'system';
  text: string;
  time: string;
  files?: { name: string; type: string; url: string }[];
}

export const doctors: Doctor[] = [
  {
    id: 1,
    name: 'د. عبدالله العنزي',
    specialty: 'باطنية',
    rating: 4.9,
    experience: 20,
    price: 150,
    available: true,
    image: '/images/vet-doctor-1.jpg',
    about: 'استشاري أمراض باطنية للخيول مع خبرة 20 عاماً في تشخيص وعلاج الأمراض الداخلية',
  },
  {
    id: 2,
    name: 'د. محمد القحطاني',
    specialty: 'جراحة',
    rating: 4.8,
    experience: 15,
    price: 200,
    available: true,
    image: '/images/vet-doctor-2.jpg',
    about: 'جراح بيطري متخصص في العمليات الجراحية للخيول والحيوانات الكبيرة',
  },
  {
    id: 3,
    name: 'د. فهد الشمري',
    specialty: 'توليد',
    rating: 4.7,
    experience: 12,
    price: 180,
    available: false,
    image: '/images/vet-doctor-1.jpg',
    about: 'متخصص في أمراض النسل والتوليد لدى الخيول والحيوانات الكبيرة',
  },
  {
    id: 4,
    name: 'د. سعد الحربي',
    specialty: 'أسنان',
    rating: 4.9,
    experience: 18,
    price: 160,
    available: true,
    image: '/images/vet-doctor-2.jpg',
    about: 'خبير في طب أسنان الخيول وجراحة الفم والفكين',
  },
  {
    id: 5,
    name: 'د. ناصر الدوسري',
    specialty: 'عيون',
    rating: 4.6,
    experience: 10,
    price: 140,
    available: true,
    image: '/images/vet-doctor-1.jpg',
    about: 'متخصص في أمراض وجراحة العيون للخيول والحيوانات الكبيرة',
  },
  {
    id: 6,
    name: 'د. بدر السبيعي',
    specialty: 'جلدية',
    rating: 4.8,
    experience: 14,
    price: 170,
    available: false,
    image: '/images/vet-doctor-2.jpg',
    about: 'متخصص في أمراض الجلد والحساسية لدى الخيول',
  },
];

export const sampleChatMessages: ChatMessage[] = [
  {
    id: 1,
    sender: 'system',
    text: 'تم بدء الاستشارة مع د. عبدالله العنزي',
    time: '10:00 ص',
  },
  {
    id: 2,
    sender: 'doctor',
    text: 'السلام عليكم، كيف يمكنني مساعدتك اليوم؟',
    time: '10:01 ص',
  },
  {
    id: 3,
    sender: 'user',
    text: 'وعليكم السلام، حصاني يعاني من سعال جاف منذ يومين',
    time: '10:02 ص',
  },
  {
    id: 4,
    sender: 'doctor',
    text: 'هل لاحظت ارتفاع في درجة حرارته؟',
    time: '10:03 ص',
  },
  {
    id: 5,
    sender: 'user',
    text: 'نعم، وصلت لـ 39.5 درجة',
    time: '10:04 ص',
  },
  {
    id: 6,
    sender: 'doctor',
    text: 'أنصحك بفحصه مباشرة. هل يمكنك إرسال صورة للحالة؟',
    time: '10:05 ص',
  },
  {
    id: 7,
    sender: 'user',
    text: 'حاضر، سأرسل صورة الآن',
    time: '10:06 ص',
  },
];

export const specialties = [
  'الكل',
  'باطنية',
  'جراحة',
  'توليد',
  'أسنان',
  'عيون',
  'جلدية',
];
