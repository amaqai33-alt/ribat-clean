export interface Store {
  id: number;
  name: string;
  category: string;
  rating: number;
  products: number;
  image: string;
  logo: string;
  description: string;
  established: string;
  city: string;
}

export interface Product {
  id: number;
  storeId: number;
  storeName: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
}

export const stores: Store[] = [
  {
    id: 1,
    name: 'مزرعة الفارس',
    category: 'مستلزمات ركوب',
    rating: 4.8,
    products: 120,
    image: '/images/store-fares.jpg',
    logo: '/images/store-fares.jpg',
    description: 'متجر متخصص في مستلزمات ركوب الخيل بأجود أنواع الجلود والمعدات',
    established: '2020',
    city: 'الرياض',
  },
  {
    id: 2,
    name: 'سوق الخيالة',
    category: 'أعلاف وشوادر',
    rating: 4.6,
    products: 85,
    image: '/images/store-khayal.jpg',
    logo: '/images/store-khayal.jpg',
    description: 'كل ما يحتاجه فارسك من أعلاف وشوادر ومستلزمات تغذية',
    established: '2019',
    city: 'جدة',
  },
  {
    id: 3,
    name: 'مستلزمات الصواب',
    category: 'أدوات عناية',
    rating: 4.9,
    products: 200,
    image: '/images/store-swab.jpg',
    logo: '/images/store-swab.jpg',
    description: 'مستلزمات العناية بالخيول من فرش وأدوات تنظيف ومنتجات العناية',
    established: '2021',
    city: 'الدمام',
  },
  {
    id: 4,
    name: 'دكان الفرس',
    category: 'إكسسوارات',
    rating: 4.7,
    products: 65,
    image: '/images/store-faras.jpg',
    logo: '/images/store-faras.jpg',
    description: 'إكسسوارات فاخرة للخيول والفرسان من أرقى الماركات العالمية',
    established: '2018',
    city: 'الرياض',
  },
  {
    id: 5,
    name: 'بيت السرج',
    category: 'سرج و Financing',
    rating: 4.5,
    products: 45,
    image: '/images/store-fares.jpg',
    logo: '/images/store-fares.jpg',
    description: 'تخصص في السرج بجميع أنواعه والمعدات المساندة',
    established: '2022',
    city: 'مكة',
  },
  {
    id: 6,
    name: 'مزرعة النخيل',
    category: 'أعلاف طبيعية',
    rating: 4.8,
    products: 150,
    image: '/images/stable-interior.jpg',
    logo: '/images/stable-interior.jpg',
    description: 'أعلاف طبيعية عضوية ومكملات غذائية للخيول',
    established: '2017',
    city: 'المدينة',
  },
  {
    id: 7,
    name: 'متجر الفارس العربي',
    category: 'ملابس ركوب',
    rating: 4.4,
    products: 90,
    image: '/images/store-khayal.jpg',
    logo: '/images/store-khayal.jpg',
    description: 'ملابس ركوب خاصة بالفرسان بأحدث التصاميم',
    established: '2023',
    city: 'أبها',
  },
  {
    id: 8,
    name: 'خيول الصحراء',
    category: 'معدات تدريب',
    rating: 4.7,
    products: 110,
    image: '/images/stable-interior.jpg',
    logo: '/images/stable-interior.jpg',
    description: 'معدات تدريب الخيول وأدوات التمارين واللياقة',
    established: '2020',
    city: 'تبوك',
  },
];

export const products: Product[] = [
  { id: 1, storeId: 1, storeName: 'مزرعة الفارس', name: 'سرج جلد طبيعي إنجليزي', price: 2500, oldPrice: 3000, image: '/images/product-saddle.jpg', category: 'سرج' },
  { id: 2, storeId: 1, storeName: 'مزرعة الفارس', name: 'لجام جلد مع زمام', price: 450, image: '/images/product-bridle.jpg', category: 'لجام' },
  { id: 3, storeId: 1, storeName: 'مزرعة الفارس', name: 'واقي رجل حصان', price: 180, image: '/images/product-bridle.jpg', category: 'واقي' },
  { id: 4, storeId: 1, storeName: 'مزرعة الفارس', name: 'فرشاة تنظيف الخيول', price: 85, image: '/images/store-swab.jpg', category: 'عناية' },
  { id: 5, storeId: 1, storeName: 'مزرعة الفارس', name: 'غطاء سرج مقاوم للماء', price: 320, image: '/images/product-saddle.jpg', category: 'غطاء' },
  { id: 6, storeId: 2, storeName: 'سوق الخيالة', name: 'زومة فم من الستانلس', price: 220, image: '/images/product-bridle.jpg', category: 'زومة' },
  { id: 7, storeId: 2, storeName: 'سوق الخيالة', name: 'أرضية إسطبل مطاطية', price: 1200, image: '/images/stable-interior.jpg', category: 'أرضية' },
  { id: 8, storeId: 2, storeName: 'سوق الخيالة', name: 'حبل قيادة', price: 65, image: '/images/product-bridle.jpg', category: 'حبال' },
  { id: 9, storeId: 3, storeName: 'مستلزمات الصواب', name: 'جرس رقبة للخيل', price: 120, image: '/images/product-saddle.jpg', category: 'جرس' },
  { id: 10, storeId: 3, storeName: 'مستلزمات الصواب', name: 'سرج غربي ترفيهي', price: 3800, image: '/images/product-saddle.jpg', category: 'سرج' },
  { id: 11, storeId: 3, storeName: 'مستلزمات الصواب', name: 'علافة أوتوماتيكية', price: 950, image: '/images/stable-interior.jpg', category: 'علافة' },
  { id: 12, storeId: 4, storeName: 'دكان الفرس', name: 'حذاء حماية للحوافر', price: 280, image: '/images/store-faras.jpg', category: 'حماية' },
  { id: 13, storeId: 4, storeName: 'دكان الفرس', name: 'رباط خيل مطاطي', price: 150, oldPrice: 200, image: '/images/product-bridle.jpg', category: 'رباط' },
  { id: 14, storeId: 4, storeName: 'دكان الفرس', name: 'جاكيت ركوب فاخر', price: 890, image: '/images/store-faras.jpg', category: 'ملابس' },
];
