export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  popular?: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export const restaurant = {
  name: "مطعم الأصالة",
  tagline: "نكهات أصيلة، بلمسة عصرية",
  currency: "ر.س",
};

export const menu: MenuCategory[] = [
  {
    id: "appetizers",
    name: "مقبلات",
    items: [
      {
        id: "hummus",
        name: "حمص بالطحينة",
        description: "حمص كريمي مع زيت الزيتون وحبات الصنوبر",
        price: 18,
        emoji: "🥙",
        popular: true,
      },
      {
        id: "fattoush",
        name: "فتوش",
        description: "خضار طازجة مع خبز محمص ودبس الرمان",
        price: 22,
        emoji: "🥗",
      },
      {
        id: "kibbeh",
        name: "كبة مقلية",
        description: "كبة برغل محشوة باللحم المفروم والصنوبر",
        price: 26,
        emoji: "🍢",
      },
    ],
  },
  {
    id: "mains",
    name: "أطباق رئيسية",
    items: [
      {
        id: "mandi",
        name: "مندي لحم",
        description: "لحم ضأن طري مع أرز مندي وتوابل خاصة",
        price: 65,
        emoji: "🍚",
        popular: true,
      },
      {
        id: "kabsa",
        name: "كبسة دجاج",
        description: "دجاج مشوي فوق أرز كبسة بالبهارات",
        price: 48,
        emoji: "🍗",
      },
      {
        id: "molokhia",
        name: "ملوخية بالدجاج",
        description: "ملوخية طازجة تقدم مع الأرز والدجاج",
        price: 42,
        emoji: "🍲",
      },
    ],
  },
  {
    id: "grills",
    name: "مشويات",
    items: [
      {
        id: "shish-tawook",
        name: "شيش طاووق",
        description: "قطع دجاج متبلة ومشوية على الفحم",
        price: 38,
        emoji: "🍢",
      },
      {
        id: "mixed-grill",
        name: "مشاوي مشكلة",
        description: "تشكيلة من اللحم والدجاج والكفتة",
        price: 72,
        emoji: "🍖",
        popular: true,
      },
    ],
  },
  {
    id: "desserts",
    name: "حلويات",
    items: [
      {
        id: "kunafa",
        name: "كنافة نابلسية",
        description: "كنافة جبنة بالقطر وجوز الهند",
        price: 24,
        emoji: "🍮",
      },
      {
        id: "umm-ali",
        name: "أم علي",
        description: "حلى ساخن بالمكسرات والقشطة",
        price: 20,
        emoji: "🍰",
      },
    ],
  },
  {
    id: "drinks",
    name: "مشروبات",
    items: [
      {
        id: "karkade",
        name: "كركديه بارد",
        description: "مشروب الكركديه المنعش",
        price: 12,
        emoji: "🥤",
      },
      {
        id: "arabic-coffee",
        name: "قهوة عربية",
        description: "قهوة عربية أصيلة بالهيل",
        price: 10,
        emoji: "☕",
      },
    ],
  },
];
