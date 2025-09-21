import boteato from "./assets/boteato.jpg";
import cheesBurger from "./assets/cheesBurger.png";
import cheesFinger from "./assets/cheesFinger.png";
import clasic from "./assets/clasic2.jpg";
import crespyburger from "./assets/crespyburger.png";
import mushroomBurger from "./assets/mushroomBurger.jpg";
import onionRings from "./assets/onionRings.png";
import person2 from "./assets/person2.png";
import salame from "./assets/salame.png";
import shawerma from "./assets/shawerma.png";

export const menuCategories = {
  sandwiches: {
    title: "ساندوتش",
    description: "ساندويشات مصنوعة بعناية",
    icon: "🥪",
    color: "from-orange-400 to-red-500",
    items: [
      {
        name: "ساندويش كريسبي",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "10",
        priceLabel: "₪",
        image: person2,
      },
      {
        name: "ساندويش زينجر",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "10",
        priceLabel: "₪",
        image: person2,
      },
      {
        name: "ساندويش ديناميت",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "10",
        priceLabel: "₪",
        image: person2,
      },
    ],
  },

  chickenMeals: {
    title: "وجبات - دجاج",
    description: "وجبات دجاج طازجة",
    icon: "🍗",
    color: "from-yellow-400 to-orange-500",
    items: [
      {
        name: "وجبة تاكو",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "23",
        priceLabel: "₪",
        image: person2,
      },
      {
        name: "وجبة كريسبي",
        description: "سلطة، بطاطا، صوص، ديرة، كولا",
        price: "23",
        priceLabel: "₪",
        image: person2,
      },
      {
        name: "وجبة زينجر",
        description: "سلطة، بطاطا، صوص، ديرة، كولا",
        price: "25",
        priceLabel: "₪",
        image: person2,
      },
      {
        name: "كريسبي تشكن برجر",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "23",
        priceLabel: "₪",
        image: crespyburger,
      },
      {
        name: "كريسبي عائلي",
        description: "سلطة، بطاطا، صوص، ديرة، كولا",
        price: "75",
        priceLabel: "₪",
        image: person2,
      },
      {
        name: "بوكس السعادة",
        description: "مجموعة متنوعة من قطع الدجاج",
        price: "10",
        priceLabel: "₪",
        image: person2,
      },
    ],
  },

  meatMeals: {
    title: "وجبات - لحمة",
    description: "وجبات لحم فاخرة",
    icon: "🍔",
    color: "from-red-500 to-orange-600",
    items: [
      {
        name: "برغر كلاسيك",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "25",
        priceLabel: "₪",
        image: clasic,
      },
      {
        name: "ماشروم برغر",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "30",
        priceLabel: "₪",
        image: mushroomBurger,
      },
      {
        name: "الموند برغر",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "28",
        priceLabel: "₪",
        image: person2,
      },
      {
        name: "سلامي برغر",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "28",
        priceLabel: "₪",
        image: salame,
      },
      {
        name: "دبل تشيز برغر",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "28",
        priceLabel: "₪",
        image: cheesBurger,
      },
      {
        name: "جوردن بلو برغر",
        description: "سلطة، بطاطا، صوص، كولا",
        price: "30",
        priceLabel: "₪",
        image: person2,
      },
    ],
  },

  appetizers: {
    title: "مقبلات",
    description: "مقبلات شهية",
    icon: "🍟",
    color: "from-amber-400 to-yellow-500",
    items: [
      {
        name: "اصابع جبنة",
        description: "اصابع الموزاريلا المقرمشة",
        price: "10",
        priceLabel: "₪",
        image: cheesFinger,
      },
      {
        name: "حلقات بصل",
        description: "حلقات بصل ذهبية مقرمشة",
        price: "10",
        priceLabel: "₪",
        image: onionRings,
      },
      {
        name: "بطاطا",
        description: "بطاطا مقلية ذهبية",
        price: "5",
        priceLabel: "₪",
        image: boteato,
      },
    ],
  },

  shawarma: {
    title: "شاورما",
    description: "شاورما اصيلة",
    icon: "🌯",
    color: "from-orange-500 to-red-600",
    items: [
      {
        name: "فرشوحة شاورما",
        description: "بطاطا، كولا",
        price: "10",
        priceLabel: "₪",
        image: shawerma,
      },
    ],
  },
};
