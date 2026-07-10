export type MenuItem = {
  name: string;
  price: string;
};

export type MenuCategory = {
  id: string;
  tabLabel: string;
  heading: string;
  icon: string;
  items: MenuItem[];
};

export const restaurant = {
  name: "مستر كنتاكي",
  nameEn: "Mr. Kentucky",
  phone: "07505521872",
  location: "الطارمية - شارع الشهداء",
  deliveryFee: "1,000 د.ع",
};

export const menu: MenuCategory[] = [
  {
    id: "kentaky",
    tabLabel: "الكنتاكي",
    heading: "الكنتاكي (حار + بارد)",
    icon: "🍗",
    items: [
      { name: "وجبة كنتاكي 2 قطع + فنكر + كولا", price: "4,000 د.ع" },
      { name: "وجبة كنتاكي 3 قطع + فنكر + كولا", price: "5,000 د.ع" },
      { name: "وجبة كنتاكي 4 قطع + فنكر + 2 كولا", price: "6,000 د.ع" },
      { name: "وجبة كنتاكي 5 قطع + فنكر + 2 كولا", price: "8,000 د.ع" },
      { name: "وجبة كنتاكي 6 قطع + فنكر + كولا عائلي", price: "10,000 د.ع" },
      { name: "وجبة كنتاكي 8 قطع + فنكر + كولا عائلي", price: "12,000 د.ع" },
      { name: "وجبة كنتاكي 10 قطع + فنكر + كولا عائلي", price: "15,000 د.ع" },
      { name: "وجبة كنتاكي 15 قطع + فنكر + كولا عائلي", price: "20,000 د.ع" },
      {
        name: "وجبة كرسي ستربس 3 قطع كنتاكي + 2 قطع ستربس + فنكر + 2 كولا",
        price: "8,000 د.ع",
      },
    ],
  },
  {
    id: "sandwich",
    tabLabel: "السندويش",
    heading: "السندويش",
    icon: "🥪",
    items: [
      { name: "تويستر", price: "2,500 د.ع" },
      { name: "تويستر راب", price: "2,500 د.ع" },
      { name: "فلر سبايسي", price: "2,500 د.ع" },
      { name: "فلر بارد", price: "2,500 د.ع" },
      { name: "بركر دجاج", price: "2,000 د.ع" },
      { name: "بركر دجاج مدخن", price: "2,000 د.ع" },
      { name: "بركر لحم", price: "3,000 د.ع" },
      { name: "بركر لحم مدخن", price: "3,000 د.ع" },
      { name: "صاج بركر لحم", price: "3,000 د.ع" },
    ],
  },
  {
    id: "rizo",
    tabLabel: "ريزو",
    heading: "ريزو",
    icon: "🌯",
    items: [
      { name: "ريزو مدخن", price: "3,000 د.ع" },
      { name: "ريزو بالجبن", price: "3,000 د.ع" },
      { name: "ريزو المستر", price: "3,000 د.ع" },
      { name: "ريزو أعشاب", price: "3,000 د.ع" },
      { name: "ريزو سبايسي", price: "3,000 د.ع" },
    ],
  },
  {
    id: "extras",
    tabLabel: "الاضافات",
    heading: "الاضافات",
    icon: "🍟",
    items: [
      { name: "علبة كولا (صغير)", price: "250 د.ع" },
      { name: "علبة كولا", price: "500 د.ع" },
      { name: "بطل كولا عائلي", price: "1,000 د.ع" },
      { name: "علبة بطاطا صغير + كولا", price: "1,000 د.ع" },
      { name: "علبة بطاطا عائلي", price: "2,000 د.ع" },
      { name: "علبة بطاطا عائلي جبن", price: "3,000 د.ع" },
      { name: "قطعة كنتاكي", price: "1,500 د.ع" },
      { name: "قطعة ستربس", price: "1,500 د.ع" },
      { name: "مقبلات صغير", price: "1,000 د.ع" },
      { name: "صمون 5 قطع", price: "500 د.ع" },
      { name: "ثومية 5 قطع", price: "1,000 د.ع" },
    ],
  },
];
