// server.ts
import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";

// src/db/index.ts
import { neon } from "@neondatabase/serverless";

// src/data/mockData.ts
var initialFoodItems = [
  // --- TORTLAR (CAKES) ---
  {
    id: "cake-red-velvet",
    title: {
      qr: "Q\u0131z\u0131l Velvet (Red Velvet)",
      uz: "Qizil Velvet (Red Velvet)",
      ru: "\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0411\u0430\u0440\u0445\u0430\u0442 (Red Velvet)",
      en: "Red Velvet Cake"
    },
    description: {
      qr: "Jumsaq q\u0131z\u0131l biskvit, may\u0131n qaymaql\u0131 pishloq kremi h\xE1m may\u0131n shiyrinlik \xFAylesimi.",
      uz: "Yumshoq qizil biskvit, nozik qaymoqli pishloq kremi va mayin shirinlik uyg'unligi.",
      ru: "\u041D\u0435\u0436\u043D\u0435\u0439\u0448\u0438\u0439 \u0431\u0430\u0440\u0445\u0430\u0442\u043D\u044B\u0439 \u0431\u0438\u0441\u043A\u0432\u0438\u0442 \u0441 \u0442\u0430\u044E\u0449\u0438\u043C \u0441\u043B\u0438\u0432\u043E\u0447\u043D\u043E-\u0441\u044B\u0440\u043D\u044B\u043C \u043A\u0440\u0435\u043C\u043E\u043C \u0427\u0438\u0437.",
      en: "Tender red velvet sponge layered with silky cream cheese frosting."
    },
    price: 45e3,
    category: "cakes",
    imageUrl: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=80",
    calories: 380,
    prepTime: 5,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: false,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Kakao", "Qaymaql\u0131 pishloq", "Vanil", "Biskvit qam\u0131r\u0131"],
      uz: ["Kakao", "Qaymoqli pishloq", "Vanil", "Biskvit xamiri"],
      ru: ["\u041A\u0430\u043A\u0430\u043E", "\u0421\u043B\u0438\u0432\u043E\u0447\u043D\u044B\u0439 \u0441\u044B\u0440", "\u0412\u0430\u043D\u0438\u043B\u044C", "\u0411\u0438\u0441\u043A\u0432\u0438\u0442"],
      en: ["Cocoa", "Cream Cheese", "Vanilla", "Sponge Flour"]
    },
    allergens: ["gluten", "dairy", "eggs"],
    rating: 5,
    ratingCount: 312,
    reviews: [
      {
        id: "rev-rv1",
        userName: "Madina A.",
        rating: 5,
        comment: "Juda mayin va shirin! Har doim shu yerdan olaman.",
        date: "2026-11-20"
      }
    ],
    nutrition: { protein: 6, fat: 18, carbs: 45 }
  },
  {
    id: "cake-pistachio-cheesecake",
    title: {
      qr: "Pista Cheesecake",
      uz: "Pista Cheesecake",
      ru: "\u0424\u0438\u0441\u0442\u0430\u0448\u043A\u043E\u0432\u044B\u0439 \u0427\u0438\u0437\u043A\u0435\u0439\u043A",
      en: "Pistachio Cheesecake"
    },
    description: {
      qr: "Qars\u0131ldaq pista b\xF3lekleri, t\xE1biyiy pista pastas\u0131 h\xE1m may\u0131n Filadelfiya pishlog'\u0131.",
      uz: "Qarsildoq pista bo'laklari, tabiiy pista pastasi va nozik Filadelfiya pishlog'i.",
      ru: "\u0418\u0437\u044B\u0441\u043A\u0430\u043D\u043D\u044B\u0439 \u0447\u0438\u0437\u043A\u0435\u0439\u043A \u0441 \u043D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0444\u0438\u0441\u0442\u0430\u0448\u043A\u043E\u0432\u043E\u0439 \u043F\u0430\u0441\u0442\u043E\u0439 \u0438 \u043E\u0442\u0431\u043E\u0440\u043D\u044B\u043C\u0438 \u0444\u0438\u0441\u0442\u0430\u0448\u043A\u0430\u043C\u0438.",
      en: "Creamy cheesecake infused with natural Sicilian pistachio paste and crunchy toppings."
    },
    price: 48e3,
    category: "cakes",
    imageUrl: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
    calories: 420,
    prepTime: 5,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: false,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Taza pista", "Qaymaq", "Filadelfiya pishloq", "Pechenye tiykar\u0131"],
      uz: ["Yangi pista", "Qaymoq", "Filadelfiya pishloq", "Pechenye asosi"],
      ru: ["\u0424\u0438\u0441\u0442\u0430\u0448\u043A\u0438", "\u0421\u043B\u0438\u0432\u043A\u0438", "\u0421\u043B\u0438\u0432\u043E\u0447\u043D\u044B\u0439 \u0441\u044B\u0440", "\u041F\u0435\u0441\u043E\u0447\u043D\u0430\u044F \u043E\u0441\u043D\u043E\u0432\u0430"],
      en: ["Pistachios", "Cream", "Cream Cheese", "Cookie Crust"]
    },
    allergens: ["dairy", "nuts", "gluten"],
    rating: 4.9,
    ratingCount: 265,
    reviews: [],
    nutrition: { protein: 8, fat: 24, carbs: 38 }
  },
  {
    id: "cake-san-sebastian",
    title: {
      qr: "San Sebastian Cheesecake",
      uz: "San Sebastian Cheesecake",
      ru: "\u0427\u0438\u0437\u043A\u0435\u0439\u043A \u0421\u0430\u043D-\u0421\u0435\u0431\u0430\u0441\u0442\u044C\u044F\u043D",
      en: "San Sebastian Cheesecake"
    },
    description: {
      qr: "\u0130spansha k\xFAydirilgen karamel qab\u0131ql\u0131, ortas\u0131 kremdey a\u01F5\u0131p turatu\u01F5\u0131n may\u0131n cheesecake.",
      uz: "Ispancha kuydirilgan karamel qobiqli, o'rtasi kremdek oqib turuvchi nozik cheesecake.",
      ru: "\u0418\u0441\u043F\u0430\u043D\u0441\u043A\u0438\u0439 \u0436\u0436\u0451\u043D\u044B\u0439 \u0447\u0438\u0437\u043A\u0435\u0439\u043A \u0441 \u043A\u0430\u0440\u0430\u043C\u0435\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u0440\u043E\u0447\u043A\u043E\u0439 \u0438 \u043D\u0435\u0436\u043D\u043E\u0439 \u043A\u0440\u0435\u043C\u043E\u0432\u043E\u0439 \u0441\u0435\u0440\u0434\u0446\u0435\u0432\u0438\u043D\u043E\u0439.",
      en: "Famous Basque burnt cheesecake with a caramelized crust and gooey molten center."
    },
    price: 42e3,
    category: "cakes",
    imageUrl: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=800&q=80",
    calories: 390,
    prepTime: 5,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: false,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Smetana", "Qaymaql\u0131 pishloq", "Karamel", "Vanil"],
      uz: ["Smetana", "Pishloq", "Karamel", "Vanil"],
      ru: ["\u0421\u043C\u0435\u0442\u0430\u043D\u0430", "\u0421\u043B\u0438\u0432\u043E\u0447\u043D\u044B\u0439 \u0441\u044B\u0440", "\u041A\u0430\u0440\u0430\u043C\u0435\u043B\u044C", "\u0412\u0430\u043D\u0438\u043B\u044C"],
      en: ["Sour Cream", "Cream Cheese", "Caramel", "Vanilla"]
    },
    allergens: ["dairy", "eggs"],
    rating: 5,
    ratingCount: 198,
    reviews: [],
    nutrition: { protein: 7, fat: 22, carbs: 32 }
  },
  {
    id: "cake-medovik",
    title: {
      qr: "Palli Tort (Medovik)",
      uz: "Asalli Tort (Medovik)",
      ru: "\u041C\u0435\u0434\u043E\u0432\u0438\u043A \u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439",
      en: "Honey Cake (Medovik)"
    },
    description: {
      qr: "8 qatlaml\u0131 xosh iyisli pal korjlar\u0131 h\xE1m je\u0144il smetana-qaymaql\u0131 may\u0131n krem.",
      uz: "8 qatlamli xushbo'y asal korjlari va yengil smetana-qaymoqli nozik krem.",
      ru: "\u0412\u043E\u0441\u0435\u043C\u044C \u0442\u043E\u043D\u043A\u0438\u0445 \u043C\u0435\u0434\u043E\u0432\u044B\u0445 \u043A\u043E\u0440\u0436\u0435\u0439 \u0441 \u0432\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u043C \u0441\u043C\u0435\u0442\u0430\u043D\u043D\u043E-\u0437\u0430\u0432\u0430\u0440\u043D\u044B\u043C \u043A\u0440\u0435\u043C\u043E\u043C.",
      en: "Traditional 8-layer golden honey cake layered with light sour cream frosting."
    },
    price: 38e3,
    category: "cakes",
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
    calories: 360,
    prepTime: 5,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: false,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["T\xE1biyiy pal", "Smetana", "Qaymaq", "Un"],
      uz: ["Tabiiy asal", "Smetana", "Qaymoq", "Un"],
      ru: ["\u041D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u043C\u0435\u0434", "\u0421\u043C\u0435\u0442\u0430\u043D\u0430", "\u0421\u043B\u0438\u0432\u043A\u0438", "\u041C\u0443\u043A\u0430"],
      en: ["Natural Honey", "Sour Cream", "Fresh Cream", "Flour"]
    },
    allergens: ["gluten", "dairy", "eggs"],
    rating: 4.8,
    ratingCount: 174,
    reviews: [],
    nutrition: { protein: 5, fat: 14, carbs: 54 }
  },
  {
    id: "cake-tiramisu",
    title: {
      qr: "\u0130talyansha Tiramisu",
      uz: "Italyancha Tiramisu",
      ru: "\u0418\u0442\u0430\u043B\u044C\u044F\u043D\u0441\u043A\u0438\u0439 \u0422\u0438\u0440\u0430\u043C\u0438\u0441\u0443",
      en: "Italian Tiramisu"
    },
    description: {
      qr: "Savoyardi pechenyeleri, espresso kofesi h\xE1m haq\u0131yq\u0131y Maskarpone italyan kremi.",
      uz: "Savoyardi pechenyelari, espresso qahvasi va haqiqiy Maskarpone italyan kremi.",
      ru: "\u0418\u0442\u0430\u043B\u044C\u044F\u043D\u0441\u043A\u0438\u0439 \u0434\u0435\u0441\u0435\u0440\u0442 \u0441 \u043F\u0435\u0447\u0435\u043D\u044C\u0435\u043C \u0421\u0430\u0432\u043E\u044F\u0440\u0434\u0438, \u043A\u043E\u0444\u0435 \u044D\u0441\u043F\u0440\u0435\u0441\u0441\u043E \u0438 \u0441\u044B\u0440\u043E\u043C \u041C\u0430\u0441\u043A\u0430\u0440\u043F\u043E\u043D\u0435.",
      en: "Authentic Italian dessert with espresso-dipped ladyfingers and whipped mascarpone cream."
    },
    price: 4e4,
    category: "cakes",
    imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    calories: 340,
    prepTime: 5,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: false,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Maskarpone", "Espresso", "Savoyardi", "Kakao"],
      uz: ["Maskarpone", "Espresso", "Savoyardi", "Kakao"],
      ru: ["\u041C\u0430\u0441\u043A\u0430\u0440\u043F\u043E\u043D\u0435", "\u042D\u0441\u043F\u0440\u0435\u0441\u0441\u043E", "\u0421\u0430\u0432\u043E\u044F\u0440\u0434\u0438", "\u041A\u0430\u043A\u0430\u043E"],
      en: ["Mascarpone", "Espresso", "Ladyfingers", "Cocoa Powder"]
    },
    allergens: ["dairy", "eggs", "gluten"],
    rating: 4.9,
    ratingCount: 220,
    reviews: [],
    nutrition: { protein: 6, fat: 18, carbs: 36 }
  },
  // --- PISIRMALAR & KRUASSANLAR (BAKERY & CROISSANTS) ---
  {
    id: "bakery-chocolate-croissant",
    title: {
      qr: "Shokoladl\u0131 Kruassan",
      uz: "Shokoladli Kruassan",
      ru: "\u0428\u043E\u043A\u043E\u043B\u0430\u0434\u043D\u044B\u0439 \u041A\u0440\u0443\u0430\u0441\u0441\u0430\u043D",
      en: "Chocolate Croissant"
    },
    description: {
      qr: "Qat-qat qars\u0131ldaq francuz qam\u0131r\u0131, ishinde qaynaq Belgiya shokolad\u0131.",
      uz: "Qat-qat qarsildoq fransuz xamiri, ichida qaynoq Belgiya shokoladi.",
      ru: "\u0425\u0440\u0443\u0441\u0442\u044F\u0449\u0438\u0439 \u0441\u043B\u043E\u0451\u043D\u044B\u0439 \u043A\u0440\u0443\u0430\u0441\u0441\u0430\u043D \u043F\u043E-\u0444\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0438 \u0441 \u043D\u0430\u0447\u0438\u043D\u043A\u043E\u0439 \u0438\u0437 \u0442\u0435\u043C\u043D\u043E\u0433\u043E \u0431\u0435\u043B\u044C\u0433\u0438\u0439\u0441\u043A\u043E\u0433\u043E \u0448\u043E\u043A\u043E\u043B\u0430\u0434\u0430.",
      en: "Flaky, buttery French croissant filled with rich melted Belgian chocolate."
    },
    price: 25e3,
    category: "bakery",
    imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    calories: 320,
    prepTime: 3,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: false,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Francuz sar\u0131 may\u0131", "Belgiya shokolad\u0131", "Un", "S\xFAt"],
      uz: ["Sariyog'", "Belgiya shokoladi", "Un", "Sut"],
      ru: ["\u0421\u043B\u0438\u0432\u043E\u0447\u043D\u043E\u0435 \u043C\u0430\u0441\u043B\u043E", "\u0411\u0435\u043B\u044C\u0433\u0438\u0439\u0441\u043A\u0438\u0439 \u0448\u043E\u043A\u043E\u043B\u0430\u0434", "\u041C\u0443\u043A\u0430", "\u041C\u043E\u043B\u043E\u043A\u043E"],
      en: ["French Butter", "Belgian Chocolate", "Flour", "Milk"]
    },
    allergens: ["gluten", "dairy"],
    rating: 4.9,
    ratingCount: 380,
    reviews: [],
    nutrition: { protein: 6, fat: 16, carbs: 39 }
  },
  {
    id: "bakery-classic-croissant",
    title: {
      qr: "Klassik Parij Kruassan\u0131",
      uz: "Klassik Parij Kruassani",
      ru: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u041F\u0430\u0440\u0438\u0436\u0441\u043A\u0438\u0439 \u041A\u0440\u0443\u0430\u0441\u0441\u0430\u043D",
      en: "Classic Parisian Croissant"
    },
    description: {
      qr: "82% t\xE1biyiy sar\u0131 maydan tayarlan\u01F5an, je\u0144il h\xE1m hawal\u0131 original francuz kruassan\u0131.",
      uz: "82% tabiiy sariyog'dan tayyorlangan, yengil va havodor original fransuz kruassani.",
      ru: "\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u0441\u043B\u0438\u0432\u043E\u0447\u043D\u044B\u0439 \u043A\u0440\u0443\u0430\u0441\u0441\u0430\u043D \u0438\u0437 \u043D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043B\u0438\u0432\u043E\u0447\u043D\u043E\u0433\u043E \u043C\u0430\u0441\u043B\u0430 82%.",
      en: "Golden, crispy, all-butter croissant baked fresh daily."
    },
    price: 2e4,
    category: "bakery",
    imageUrl: "https://images.unsplash.com/photo-1549903072-7e6e0bedb7fb?auto=format&fit=crop&w=800&q=80",
    calories: 270,
    prepTime: 3,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: false,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Francuz sar\u0131 may\u0131", "Un", "S\xFAt"],
      uz: ["Fransuz sariyog'i", "Un", "Sut"],
      ru: ["\u0421\u043B\u0438\u0432\u043E\u0447\u043D\u043E\u0435 \u043C\u0430\u0441\u043B\u043E 82%", "\u041C\u0443\u043A\u0430", "\u041C\u043E\u043B\u043E\u043A\u043E"],
      en: ["French Butter", "Flour", "Milk"]
    },
    allergens: ["gluten", "dairy"],
    rating: 4.8,
    ratingCount: 190,
    reviews: [],
    nutrition: { protein: 5, fat: 14, carbs: 31 }
  },
  {
    id: "bakery-cinnabon",
    title: {
      qr: "D\xE1rshindi Sinnabon",
      uz: "Dolchinli Sinnabon",
      ru: "\u0421\u0438\u043D\u043D\u0430\u0431\u043E\u043D \u0441 \u043A\u043E\u0440\u0438\u0446\u0435\u0439",
      en: "Cinnamon Roll (Cinnabon)"
    },
    description: {
      qr: "Iss\u0131 h\xE1m xosh iyisli seylon d\xE1rshini sonday-aq erigen qaymaql\u0131 krem menen oral\u01F5an b\xF3lke.",
      uz: "Issiq va xushbo'y seylon dolchini hamda erigan qaymoqli krem bilan yopilgan bulochka.",
      ru: "\u0410\u0440\u043E\u043C\u0430\u0442\u043D\u0430\u044F \u0431\u0443\u043B\u043E\u0447\u043A\u0430 \u0441 \u0446\u0435\u0439\u043B\u043E\u043D\u0441\u043A\u043E\u0439 \u043A\u043E\u0440\u0438\u0446\u0435\u0439 \u0438 \u0433\u043B\u0430\u0437\u0443\u0440\u044C\u044E \u0438\u0437 \u0441\u043B\u0438\u0432\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u044B\u0440\u0430.",
      en: "Warm cinnamon roll topped with rich signature cream cheese icing."
    },
    price: 28e3,
    category: "bakery",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    calories: 410,
    prepTime: 5,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: false,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Seylon d\xE1rshini", "Qaymaql\u0131 glazur", "Sar\u0131 may", "Qam\u0131r"],
      uz: ["Seylon dolchini", "Qaymoqli glazur", "Sariyog'", "Xamir"],
      ru: ["\u041A\u043E\u0440\u0438\u0446\u0430", "\u0421\u043B\u0438\u0432\u043E\u0447\u043D\u0430\u044F \u0433\u043B\u0430\u0437\u0443\u0440\u044C", "\u041C\u0430\u0441\u043B\u043E", "\u0421\u0434\u043E\u0431\u043D\u043E\u0435 \u0442\u0435\u0441\u0442\u043E"],
      en: ["Ceylon Cinnamon", "Cream Cheese Glaze", "Butter", "Dough"]
    },
    allergens: ["gluten", "dairy"],
    rating: 4.9,
    ratingCount: 230,
    reviews: [],
    nutrition: { protein: 6, fat: 18, carbs: 56 }
  },
  // --- PIROJNIYLAR (PASTRIES) ---
  {
    id: "pastry-ekler",
    title: {
      qr: "Francuz Ekleri",
      uz: "Ekler (Fransuzcha)",
      ru: "\u0424\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0438\u0439 \u042D\u043A\u043B\u0435\u0440",
      en: "French Eclair"
    },
    description: {
      qr: "Je\u0144il choux qam\u0131r\u0131, ishinde vanilli may\u0131n qaynatpa krem h\xE1m qara shokoladl\u0131 glazur.",
      uz: "Yengil choux xamiri, ichida vanilli nozik zavarnoy krem va qora shokoladli glazur.",
      ru: "\u0424\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0438\u0439 \u0437\u0430\u0432\u0430\u0440\u043D\u043E\u0439 \u044D\u043A\u043B\u0435\u0440 \u0441 \u043D\u0435\u0436\u043D\u044B\u043C \u0432\u0430\u043D\u0438\u043B\u044C\u043D\u044B\u043C \u043A\u0440\u0435\u043C\u043E\u043C \u0438 \u0431\u0435\u043B\u044C\u0433\u0438\u0439\u0441\u043A\u0438\u043C \u0448\u043E\u043A\u043E\u043B\u0430\u0434\u043E\u043C.",
      en: "Crisp choux pastry filled with vanilla custard and dipped in chocolate ganache."
    },
    price: 2e4,
    category: "pastries",
    imageUrl: "https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=800&q=80",
    calories: 230,
    prepTime: 3,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: false,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Qaynatpa qam\u0131r", "Qaynatpa krem", "Qara shokolad"],
      uz: ["Zavarnoy xamir", "Zavarnoy krem", "Qora shokolad"],
      ru: ["\u0417\u0430\u0432\u0430\u0440\u043D\u043E\u0435 \u0442\u0435\u0441\u0442\u043E", "\u0417\u0430\u0432\u0430\u0440\u043D\u043E\u0439 \u043A\u0440\u0435\u043C \u041F\u0430\u0442\u0438\u0441\u044C\u0435\u0440", "\u0422\u0435\u043C\u043D\u044B\u0439 \u0448\u043E\u043A\u043E\u043B\u0430\u0434"],
      en: ["Choux Pastry", "Pastry Cream", "Dark Chocolate"]
    },
    allergens: ["gluten", "dairy", "eggs"],
    rating: 4.8,
    ratingCount: 160,
    reviews: [],
    nutrition: { protein: 4, fat: 12, carbs: 28 }
  },
  {
    id: "pastry-strawberry-tart",
    title: {
      qr: "Qulp\u0131nayl\u0131 Tart",
      uz: "Qulupnayli Tart",
      ru: "\u041A\u043B\u0443\u0431\u043D\u0438\u0447\u043D\u044B\u0439 \u0422\u0430\u0440\u0442",
      en: "Strawberry Tart"
    },
    description: {
      qr: "Qars\u0131ldaq qum qam\u0131r\u0131, sitrusl\u0131 krem Patisser h\xE1m taza \xFAzilgen shiyrin qulp\u0131naylar.",
      uz: "Qarsildoq qum xamiri, sitrusli krem Patisser va yangi terilgan shirin qulupnaylar.",
      ru: "\u0425\u0440\u0443\u0441\u0442\u044F\u0449\u0430\u044F \u043F\u0435\u0441\u043E\u0447\u043D\u0430\u044F \u0442\u0430\u0440\u0442\u0430\u043B\u0435\u0442\u043A\u0430 \u0441 \u043A\u0440\u0435\u043C\u043E\u043C \u041F\u0430\u0442\u0438\u0441\u044C\u0435\u0440 \u0438 \u0441\u043E\u0447\u043D\u043E\u0439 \u043A\u043B\u0443\u0431\u043D\u0438\u043A\u043E\u0439.",
      en: "Crisp shortbread tart crust with silky custard and fresh sweet strawberries."
    },
    price: 28e3,
    category: "pastries",
    imageUrl: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=80",
    calories: 260,
    prepTime: 4,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: false,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Taza qulp\u0131nay", "Krem Patisser", "Qum qam\u0131r"],
      uz: ["Yangi qulupnay", "Krem Patisser", "Qum xamir"],
      ru: ["\u0421\u0432\u0435\u0436\u0430\u044F \u043A\u043B\u0443\u0431\u043D\u0438\u043A\u0430", "\u041A\u0440\u0435\u043C \u041F\u0430\u0442\u0438\u0441\u044C\u0435\u0440", "\u041F\u0435\u0441\u043E\u0447\u043D\u043E\u0435 \u0442\u0435\u0441\u0442\u043E"],
      en: ["Fresh Strawberries", "Pastry Cream", "Shortcrust Pastry"]
    },
    allergens: ["gluten", "dairy", "eggs"],
    rating: 4.9,
    ratingCount: 145,
    reviews: [],
    nutrition: { protein: 4, fat: 11, carbs: 35 }
  },
  // --- KOFE & ISHIMLIKLER (COFFEE & BEVERAGES) ---
  {
    id: "coffee-spanish-latte",
    title: {
      qr: "Spanish Latte (Muzday / Iss\u0131)",
      uz: "Spanish Latte (Muzli / Issiq)",
      ru: "\u0418\u0441\u043F\u0430\u043D\u0441\u043A\u0438\u0439 \u041B\u0430\u0442\u0442\u0435 (\u0425\u043E\u043B\u043E\u0434\u043D\u044B\u0439 / \u0413\u043E\u0440\u044F\u0447\u0438\u0439)",
      en: "Spanish Latte (Iced / Hot)"
    },
    description: {
      qr: "Arabika espresso, qoy\u0131lt\u0131r\u0131l\u01F5an s\xFAt h\xE1m may\u0131n s\xFAt k\xF3bigi menen xosh iyisli kofe.",
      uz: "Arabika espresso, quyiltirilgan sut va mayin sut ko'pigi bilan xushbo'y qahva.",
      ru: "\u0410\u0440\u043E\u043C\u0430\u0442\u043D\u044B\u0439 \u044D\u0441\u043F\u0440\u0435\u0441\u0441\u043E \u0438\u0437 100% \u0430\u0440\u0430\u0431\u0438\u043A\u0438 \u0441\u043E \u0441\u0433\u0443\u0449\u0435\u043D\u043D\u044B\u043C \u043C\u043E\u043B\u043E\u043A\u043E\u043C \u0438 \u0432\u043E\u0437\u0434\u0443\u0448\u043D\u043E\u0439 \u043C\u043E\u043B\u043E\u0447\u043D\u043E\u0439 \u043F\u0435\u043D\u043A\u043E\u0439.",
      en: "Rich espresso poured over sweet condensed milk and steamed creamy milk."
    },
    price: 28e3,
    category: "coffee",
    imageUrl: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
    calories: 190,
    prepTime: 4,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: true,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Arabika espresso", "Taza s\xFAt", "Qoy\u0131lt\u0131r\u0131l\u01F5an s\xFAt"],
      uz: ["Arabika espresso", "Sut", "Quyiltirilgan sut"],
      ru: ["\u042D\u0441\u043F\u0440\u0435\u0441\u0441\u043E \u0410\u0440\u0430\u0431\u0438\u043A\u0430", "\u041C\u043E\u043B\u043E\u043A\u043E", "\u0421\u0433\u0443\u0449\u0435\u043D\u043D\u043E\u0435 \u043C\u043E\u043B\u043E\u043A\u043E"],
      en: ["Arabica Espresso", "Fresh Milk", "Condensed Milk"]
    },
    allergens: ["dairy"],
    rating: 5,
    ratingCount: 420,
    reviews: [],
    nutrition: { protein: 6, fat: 5, carbs: 26 }
  },
  {
    id: "coffee-cappuccino",
    title: {
      qr: "Klassik Kapuchino (\xDAlken)",
      uz: "Klassik Kapuchino (Katta)",
      ru: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u041A\u0430\u043F\u0443\u0447\u0438\u043D\u043E (\u0411\u043E\u043B\u044C\u0448\u043E\u0439)",
      en: "Classic Cappuccino (Large)"
    },
    description: {
      qr: "Klassik \u0130taliya recepti boy\u0131nsha qoy\u0131w espresso h\xE1m qal\u0131\u0144 jipekdey s\xFAt k\xF3bigi.",
      uz: "Klassik Italiya retsepti bo'yicha boy espresso va qalin ipakdek sut ko'pigi.",
      ru: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0438\u0442\u0430\u043B\u044C\u044F\u043D\u0441\u043A\u0438\u0439 \u043A\u043E\u0444\u0435 \u0441 \u0433\u0443\u0441\u0442\u043E\u0439 \u0431\u0430\u0440\u0445\u0430\u0442\u0438\u0441\u0442\u043E\u0439 \u043F\u0435\u043D\u043A\u043E\u0439.",
      en: "Traditional Italian espresso balanced with silky steamed and frothed milk."
    },
    price: 22e3,
    category: "coffee",
    imageUrl: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80",
    calories: 120,
    prepTime: 3,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: true,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Espresso", "S\xFAt", "D\xE1rshin"],
      uz: ["Espresso", "Sut", "Dolchin"],
      ru: ["\u042D\u0441\u043F\u0440\u0435\u0441\u0441\u043E", "\u0412\u0437\u0431\u0438\u0442\u043E\u0435 \u043C\u043E\u043B\u043E\u043A\u043E", "\u041A\u043E\u0440\u0438\u0446\u0430"],
      en: ["Espresso", "Steamed Milk", "Cinnamon Dust"]
    },
    allergens: ["dairy"],
    rating: 4.8,
    ratingCount: 310,
    reviews: [],
    nutrition: { protein: 5, fat: 4, carbs: 12 }
  },
  {
    id: "coffee-berry-tea",
    title: {
      qr: "Miyweli Avtorl\u0131q Shay",
      uz: "Rezavor Mevali Mualliflik Choyi",
      ru: "\u0410\u0432\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u042F\u0433\u043E\u0434\u043D\u044B\u0439 \u0427\u0430\u0439",
      en: "Signature Berry Tea"
    },
    description: {
      qr: "T\xE1biyiy miyweler, qulp\u0131nay h\xE1m taza jalp\u0131z benen arnawl\u0131 sh\xE1nekte demlengen j\u0131ll\u0131 shay.",
      uz: "Tabiiy mevalar, qulupnay va yangi yalpiz bilan damlangan iliq choy.",
      ru: "\u0410\u0440\u043E\u043C\u0430\u0442\u043D\u044B\u0439 \u0447\u0430\u0439 \u0441\u043E \u0441\u0432\u0435\u0436\u0435\u0439 \u043A\u043B\u0443\u0431\u043D\u0438\u043A\u043E\u0439, \u044F\u0433\u043E\u0434\u0430\u043C\u0438 \u0438 \u043C\u044F\u0442\u043E\u0439 \u0432 \u0447\u0430\u0439\u043D\u0438\u0447\u043A\u0435.",
      en: "Warm soothing pot of tea infused with sweet strawberries, berry syrup, and mint."
    },
    price: 2e4,
    category: "coffee",
    imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
    calories: 60,
    prepTime: 4,
    spicyLevel: 0,
    isVegetarian: true,
    isGlutenFree: true,
    isHalal: true,
    isNationalSpecial: false,
    isAvailable: true,
    ingredients: {
      qr: ["Qara/k\xF3k shay", "Qulp\u0131nay", "Jalp\u0131z", "T\xE1biyiy pal"],
      uz: ["Qora/ko'k choy", "Qulupnay", "Yalpiz", "Asal"],
      ru: ["\u0427\u0435\u0440\u043D\u044B\u0439/\u0437\u0435\u043B\u0435\u043D\u044B\u0439 \u0447\u0430\u0439", "\u041A\u043B\u0443\u0431\u043D\u0438\u043A\u0430", "\u041C\u044F\u0442\u0430", "\u041C\u0435\u0434"],
      en: ["Black/Green Tea", "Strawberries", "Mint", "Honey"]
    },
    allergens: [],
    rating: 4.8,
    ratingCount: 140,
    reviews: [],
    nutrition: { protein: 0, fat: 0, carbs: 15 }
  }
];

// src/config/env.ts
import dotenv from "dotenv";
try {
  dotenv.config();
} catch {
}
var DATABASE_URL = process.env.DATABASE_URL || "";
var TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || "";
var ADMIN_ID = process.env.ADMIN_ID || "";
var WEB_APP_URL = process.env.WEB_APP_URL || "https://qrmenu-sigma-gold.vercel.app";
var ADMIN_AUTH_TOKEN = process.env.ADMIN_AUTH_TOKEN || "cb_auth_session_token";

// src/db/index.ts
var sql = neon(DATABASE_URL || "postgresql://placeholder:placeholder@localhost/db");
var cachedFoods = [...initialFoodItems];
var cachedOrders = [];
var cachedCalls = [];
var cachedTables = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
var cachedSettings = {
  telegramUsername: "sifaddinov",
  instagramUsername: "sifaddinovv"
};
async function getFoods() {
  try {
    const rows = await sql`SELECT data FROM foods ORDER BY created_at ASC;`;
    if (rows && rows.length > 0) {
      cachedFoods = rows.map((r) => r.data);
    }
    return cachedFoods;
  } catch (err) {
    console.error("[NEON DB] Failed to fetch foods, using cache:", err);
    return cachedFoods;
  }
}
async function addFood(item) {
  try {
    await sql`
      INSERT INTO foods (id, category, price, data)
      VALUES (${item.id}, ${item.category || "other"}, ${item.price || 0}, ${JSON.stringify(item)})
      ON CONFLICT (id) DO UPDATE SET
        category = EXCLUDED.category,
        price = EXCLUDED.price,
        data = EXCLUDED.data,
        updated_at = NOW();
    `;
    cachedFoods = [item, ...cachedFoods.filter((f) => f.id !== item.id)];
    return item;
  } catch (err) {
    console.error("[NEON DB] Failed to add food:", err);
    throw err;
  }
}
async function updateFood(id, updated) {
  try {
    const existing = await sql`SELECT data FROM foods WHERE id = ${id} LIMIT 1;`;
    let currentData = existing && existing.length > 0 ? existing[0].data : cachedFoods.find((f) => f.id === id) || initialFoodItems.find((f) => f.id === id);
    const merged = {
      ...currentData || initialFoodItems[0],
      ...updated,
      id
    };
    await sql`
      INSERT INTO foods (id, category, price, data)
      VALUES (${id}, ${merged.category || "other"}, ${merged.price || 0}, ${JSON.stringify(merged)})
      ON CONFLICT (id) DO UPDATE SET
        category = EXCLUDED.category,
        price = EXCLUDED.price,
        data = EXCLUDED.data,
        updated_at = NOW();
    `;
    cachedFoods = cachedFoods.map((f) => f.id === id ? merged : f);
    if (!cachedFoods.some((f) => f.id === id)) {
      cachedFoods.push(merged);
    }
    return merged;
  } catch (err) {
    console.error("[NEON DB] Failed to update food:", err);
    throw err;
  }
}
async function deleteFood(id) {
  try {
    await sql`DELETE FROM foods WHERE id = ${id};`;
    cachedFoods = cachedFoods.filter((f) => f.id !== id);
    return true;
  } catch (err) {
    console.error("[NEON DB] Failed to delete food:", err);
    throw err;
  }
}
async function getOrders() {
  try {
    const rows = await sql`SELECT data FROM orders ORDER BY created_at DESC;`;
    if (rows) {
      cachedOrders = rows.map((r) => r.data);
    }
    return cachedOrders;
  } catch (err) {
    console.error("[NEON DB] Failed to fetch orders, using cache:", err);
    return cachedOrders;
  }
}
async function createOrder(order) {
  try {
    const existing = await sql`SELECT data FROM orders WHERE id = ${order.id} LIMIT 1;`;
    if (existing && existing.length > 0) {
      return existing[0].data;
    }
    await sql`
      INSERT INTO orders (id, table_number, total_amount, status, data)
      VALUES (
        ${order.id},
        ${String(order.tableNumber)},
        ${Number(order.totalAmount || 0)},
        ${order.status || "preparing"},
        ${JSON.stringify(order)}
      )
      ON CONFLICT (id) DO NOTHING;
    `;
    cachedOrders = [order, ...cachedOrders.filter((o) => o.id !== order.id)];
    return order;
  } catch (err) {
    console.error("[NEON DB] Failed to create order:", err);
    throw err;
  }
}
async function updateOrderStatus(id, status) {
  try {
    const existing = await sql`SELECT data FROM orders WHERE id = ${id} LIMIT 1;`;
    if (!existing || existing.length === 0) return null;
    const currentOrder = existing[0].data;
    currentOrder.status = status;
    await sql`
      UPDATE orders
      SET status = ${status},
          data = ${JSON.stringify(currentOrder)},
          updated_at = NOW()
      WHERE id = ${id};
    `;
    cachedOrders = cachedOrders.map((o) => o.id === id ? currentOrder : o);
    return currentOrder;
  } catch (err) {
    console.error("[NEON DB] Failed to update order status:", err);
    throw err;
  }
}
async function deleteOrder(id) {
  try {
    await sql`DELETE FROM orders WHERE id = ${id};`;
    cachedOrders = cachedOrders.filter((o) => o.id !== id);
    return true;
  } catch (err) {
    console.error("[NEON DB] Failed to delete order:", err);
    throw err;
  }
}
async function getWaiterCalls() {
  try {
    const rows = await sql`SELECT data FROM waiter_calls ORDER BY created_at DESC;`;
    if (rows) {
      cachedCalls = rows.map((r) => r.data);
    }
    return cachedCalls;
  } catch (err) {
    console.error("[NEON DB] Failed to fetch waiter calls, using cache:", err);
    return cachedCalls;
  }
}
async function createWaiterCall(call) {
  try {
    await sql`
      INSERT INTO waiter_calls (id, table_number, type, status, timestamp, data)
      VALUES (
        ${call.id},
        ${String(call.tableNumber)},
        ${call.type || "waiter"},
        ${call.status || "active"},
        ${call.timestamp || "12:00"},
        ${JSON.stringify(call)}
      )
      ON CONFLICT (id) DO NOTHING;
    `;
    cachedCalls = [call, ...cachedCalls.filter((c) => c.id !== call.id)];
    return call;
  } catch (err) {
    console.error("[NEON DB] Failed to create waiter call:", err);
    throw err;
  }
}
async function resolveWaiterCall(id) {
  try {
    const existing = await sql`SELECT data FROM waiter_calls WHERE id = ${id} LIMIT 1;`;
    if (!existing || existing.length === 0) return null;
    const currentCall = existing[0].data;
    currentCall.status = "resolved";
    await sql`
      UPDATE waiter_calls
      SET status = 'resolved',
          data = ${JSON.stringify(currentCall)},
          updated_at = NOW()
      WHERE id = ${id};
    `;
    cachedCalls = cachedCalls.map((c) => c.id === id ? currentCall : c);
    return currentCall;
  } catch (err) {
    console.error("[NEON DB] Failed to resolve waiter call:", err);
    throw err;
  }
}
async function resolveWaiterCallsByTable(tableNumber, callType = "waiter") {
  try {
    const isWaiterType = callType === "waiter" || callType === "call_waiter";
    const rows = await sql`
      SELECT id, data FROM waiter_calls
      WHERE table_number = ${String(tableNumber)}
        AND (status = 'active' OR status = 'pending')
        AND (
          (${isWaiterType} = TRUE AND (type = 'waiter' OR type = 'call_waiter'))
          OR type = ${callType}
        );
    `;
    const resolvedList = [];
    if (rows && rows.length > 0) {
      for (const r of rows) {
        const item = typeof r.data === "string" ? JSON.parse(r.data) : r.data;
        item.status = "resolved";
        resolvedList.push(item);
        await sql`
          UPDATE waiter_calls
          SET status = 'resolved',
              data = ${JSON.stringify(item)},
              updated_at = NOW()
          WHERE id = ${r.id};
        `;
      }
    }
    cachedCalls = cachedCalls.map((c) => {
      if (String(c.tableNumber) === String(tableNumber) && (c.status === "active" || c.status === "pending") && (isWaiterType && (c.type === "waiter" || c.type === "call_waiter") || c.type === callType)) {
        return { ...c, status: "resolved" };
      }
      return c;
    });
    return resolvedList;
  } catch (err) {
    console.error("[NEON DB] Failed to batch resolve waiter calls by table:", err);
    throw err;
  }
}
async function deleteWaiterCall(id) {
  try {
    await sql`DELETE FROM waiter_calls WHERE id = ${id};`;
    cachedCalls = cachedCalls.filter((c) => c.id !== id);
    return true;
  } catch (err) {
    console.error("[NEON DB] Failed to delete waiter call:", err);
    throw err;
  }
}
async function getTables() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS cafe_tables (
        table_number TEXT PRIMARY KEY,
        sort_order INTEGER DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    const rows = await sql`
      SELECT table_number 
      FROM cafe_tables 
      ORDER BY sort_order ASC, created_at ASC;
    `;
    if (rows && rows.length > 0) {
      cachedTables = rows.map((r) => String(r.table_number));
    } else {
      const defaults = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
      for (let i = 0; i < defaults.length; i++) {
        await sql`
          INSERT INTO cafe_tables (table_number, sort_order)
          VALUES (${defaults[i]}, ${i + 1})
          ON CONFLICT (table_number) DO NOTHING;
        `;
      }
      cachedTables = defaults;
    }
    return cachedTables;
  } catch (err) {
    console.error("[NEON DB] Failed to fetch tables, using cache:", err);
    return cachedTables;
  }
}
async function addTable(tableNumber) {
  const trimmed = tableNumber.trim();
  if (!trimmed) return cachedTables;
  try {
    const num = parseInt(trimmed);
    const sortOrder = !isNaN(num) ? num : 999;
    await sql`
      INSERT INTO cafe_tables (table_number, sort_order)
      VALUES (${trimmed}, ${sortOrder})
      ON CONFLICT (table_number) DO NOTHING;
    `;
    return await getTables();
  } catch (err) {
    console.error("[NEON DB] Failed to add table:", err);
    if (!cachedTables.includes(trimmed)) {
      cachedTables.push(trimmed);
    }
    return cachedTables;
  }
}
async function deleteTable(tableNumber) {
  const trimmed = tableNumber.trim();
  try {
    await sql`DELETE FROM cafe_tables WHERE table_number = ${trimmed};`;
    cachedTables = cachedTables.filter((t) => t !== trimmed);
    return cachedTables;
  } catch (err) {
    console.error("[NEON DB] Failed to delete table:", err);
    cachedTables = cachedTables.filter((t) => t !== trimmed);
    return cachedTables;
  }
}
async function setTablesBatch(tablesList) {
  const cleaned = Array.from(new Set(tablesList.map((t) => String(t).trim()).filter(Boolean)));
  if (cleaned.length === 0) return cachedTables;
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS cafe_tables (
        table_number TEXT PRIMARY KEY,
        sort_order INTEGER DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await sql`DELETE FROM cafe_tables;`;
    for (let i = 0; i < cleaned.length; i++) {
      const tbl = cleaned[i];
      const num = parseInt(tbl);
      const sortOrder = !isNaN(num) ? num : i + 1;
      await sql`
        INSERT INTO cafe_tables (table_number, sort_order)
        VALUES (${tbl}, ${sortOrder})
        ON CONFLICT (table_number) DO NOTHING;
      `;
    }
    cachedTables = cleaned;
    return cachedTables;
  } catch (err) {
    console.error("[NEON DB] Failed to save tables batch:", err);
    cachedTables = cleaned;
    return cachedTables;
  }
}
async function getSettings() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );
    `;
    const rows = await sql`SELECT key, value FROM settings;`;
    if (rows && rows.length > 0) {
      const res = { ...cachedSettings };
      rows.forEach((r) => {
        if (r.key === "telegram_username") res.telegramUsername = r.value;
        if (r.key === "instagram_username") res.instagramUsername = r.value;
      });
      cachedSettings = res;
    }
    return cachedSettings;
  } catch (err) {
    console.error("[NEON DB] Failed to fetch settings, using cache:", err);
    return cachedSettings;
  }
}
async function updateSettings(settings) {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );
    `;
    if (settings.telegramUsername !== void 0) {
      const cleanTg = settings.telegramUsername.replace(/^https?:\/\/(www\.)?t\.me\//i, "").replace(/^https?:\/\/(www\.)?telegram\.me\//i, "").replace(/^t\.me\//i, "").replace(/^@/, "").replace(/\/$/, "").trim();
      await sql`
        INSERT INTO settings (key, value)
        VALUES ('telegram_username', ${cleanTg})
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
      `;
      cachedSettings.telegramUsername = cleanTg;
    }
    if (settings.instagramUsername !== void 0) {
      const cleanInsta = settings.instagramUsername.replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/^instagram\.com\//i, "").replace(/^@/, "").replace(/\/$/, "").trim();
      await sql`
        INSERT INTO settings (key, value)
        VALUES ('instagram_username', ${cleanInsta})
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
      `;
      cachedSettings.instagramUsername = cleanInsta;
    }
    return cachedSettings;
  } catch (err) {
    console.error("[NEON DB] Failed to update settings:", err);
    throw err;
  }
}
async function getSyncData() {
  try {
    const [ordersRows, callsRows, foodsRows, settingsRows, tablesRows] = await Promise.all([
      sql`SELECT data FROM orders ORDER BY created_at DESC;`,
      sql`SELECT data FROM waiter_calls ORDER BY created_at DESC;`,
      sql`SELECT data FROM foods ORDER BY created_at ASC;`,
      sql`SELECT key, value FROM settings;`.catch(() => []),
      sql`SELECT table_number FROM cafe_tables ORDER BY sort_order ASC, created_at ASC;`.catch(() => [])
    ]);
    const orders = ordersRows.map((r) => r.data);
    const waiterCalls = callsRows.map((r) => r.data);
    const foods = foodsRows.length > 0 ? foodsRows.map((r) => r.data) : initialFoodItems;
    if (settingsRows && settingsRows.length > 0) {
      settingsRows.forEach((r) => {
        if (r.key === "telegram_username") cachedSettings.telegramUsername = r.value;
        if (r.key === "instagram_username") cachedSettings.instagramUsername = r.value;
      });
    }
    if (tablesRows && tablesRows.length > 0) {
      cachedTables = tablesRows.map((r) => String(r.table_number));
    }
    cachedOrders = orders;
    cachedCalls = waiterCalls;
    cachedFoods = foods;
    return {
      orders,
      waiterCalls,
      foods,
      settings: cachedSettings,
      tables: cachedTables,
      serverTime: Date.now()
    };
  } catch (err) {
    console.error("[NEON DB] Failed to get sync data, using cache:", err);
    return {
      orders: cachedOrders,
      waiterCalls: cachedCalls,
      foods: cachedFoods,
      settings: cachedSettings,
      tables: cachedTables,
      serverTime: Date.now()
    };
  }
}
async function saveImage(id, mimeType, base64Data) {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS images (
        id TEXT PRIMARY KEY,
        mime_type TEXT NOT NULL,
        data TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    await sql`
      INSERT INTO images (id, mime_type, data)
      VALUES (${id}, ${mimeType}, ${base64Data})
      ON CONFLICT (id) DO UPDATE SET
        mime_type = EXCLUDED.mime_type,
        data = EXCLUDED.data,
        created_at = NOW();
    `;
    return `/api/images/${id}`;
  } catch (err) {
    console.error("[NEON DB] Failed to save image:", err);
    throw err;
  }
}
async function getImage(id) {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS images (
        id TEXT PRIMARY KEY,
        mime_type TEXT NOT NULL,
        data TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    const rows = await sql`SELECT mime_type, data FROM images WHERE id = ${id} LIMIT 1;`;
    if (rows && rows.length > 0) {
      return {
        mimeType: rows[0].mime_type,
        data: rows[0].data
      };
    }
    return null;
  } catch (err) {
    console.error("[NEON DB] Failed to get image:", err);
    return null;
  }
}
var cachedTelegramUsers = /* @__PURE__ */ new Map();
var telegramTableChecked = false;
async function ensureTelegramUsersTable() {
  if (telegramTableChecked) return;
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS telegram_users (
        id BIGINT PRIMARY KEY,
        first_name TEXT,
        last_name TEXT,
        username TEXT,
        phone_number TEXT,
        lang TEXT DEFAULT 'qr',
        last_interaction TIMESTAMPTZ DEFAULT NOW(),
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    telegramTableChecked = true;
  } catch (err) {
    console.warn("[NEON DB] Could not check telegram_users table:", err);
  }
}
async function saveTelegramUser(user) {
  const existing = cachedTelegramUsers.get(user.id);
  const updated = {
    ...existing,
    id: user.id,
    first_name: user.first_name ?? existing?.first_name,
    last_name: user.last_name ?? existing?.last_name,
    username: user.username ?? existing?.username,
    phone_number: user.phone_number ?? existing?.phone_number,
    lang: user.lang ?? existing?.lang ?? "qr",
    last_interaction: (/* @__PURE__ */ new Date()).toISOString()
  };
  cachedTelegramUsers.set(user.id, updated);
  try {
    await ensureTelegramUsersTable();
    await sql`
      INSERT INTO telegram_users (id, first_name, last_name, username, phone_number, lang, last_interaction)
      VALUES (
        ${user.id},
        ${user.first_name || null},
        ${user.last_name || null},
        ${user.username || null},
        ${user.phone_number || null},
        ${user.lang || "qr"},
        NOW()
      )
      ON CONFLICT (id) DO UPDATE SET
        first_name = COALESCE(EXCLUDED.first_name, telegram_users.first_name),
        last_name = COALESCE(EXCLUDED.last_name, telegram_users.last_name),
        username = COALESCE(EXCLUDED.username, telegram_users.username),
        phone_number = COALESCE(EXCLUDED.phone_number, telegram_users.phone_number),
        lang = COALESCE(EXCLUDED.lang, telegram_users.lang),
        last_interaction = NOW();
    `;
  } catch (err) {
    console.error("[NEON DB] Failed to save telegram user:", err);
  }
}
async function getTelegramUser(id) {
  if (cachedTelegramUsers.has(id)) {
    return cachedTelegramUsers.get(id);
  }
  try {
    const rows = await sql`SELECT * FROM telegram_users WHERE id = ${id} LIMIT 1;`;
    if (rows && rows.length > 0) {
      const record = rows[0];
      cachedTelegramUsers.set(id, record);
      return record;
    }
    return null;
  } catch (err) {
    console.error("[NEON DB] Failed to get telegram user:", err);
    return null;
  }
}

// src/bot/telegramBot.ts
var TG_API = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;
async function callTelegramApi(method, body) {
  try {
    const res = await fetch(`${TG_API}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!data.ok) {
      console.error(`[Telegram API Error] ${method}:`, data);
    }
    return data;
  } catch (err) {
    console.error(`[Telegram API Network Error] ${method}:`, err);
    return null;
  }
}
async function sendTelegramMessage(chatId, text, options = {}) {
  return callTelegramApi("sendMessage", {
    chat_id: chatId,
    text,
    parse_mode: options.parse_mode || "HTML",
    reply_markup: options.reply_markup,
    disable_web_page_preview: true
  });
}
async function editTelegramMessage(chatId, messageId, text, options = {}) {
  return callTelegramApi("editMessageText", {
    chat_id: chatId,
    message_id: messageId,
    text,
    parse_mode: options.parse_mode || "HTML",
    reply_markup: options.reply_markup,
    disable_web_page_preview: true
  });
}
async function answerCallbackQuery(callbackQueryId, text, showAlert = false) {
  return callTelegramApi("answerCallbackQuery", {
    callback_query_id: callbackQueryId,
    text,
    show_alert: showAlert
  });
}
async function sendKeyboardRemovalMarker(chatId) {
  try {
    const res = await callTelegramApi("sendMessage", {
      chat_id: chatId,
      text: "\u{1F370}",
      disable_notification: true,
      reply_markup: { remove_keyboard: true }
    });
    return res?.result?.message_id ?? null;
  } catch {
    return null;
  }
}
async function setupTelegramWebhook(baseUrl) {
  const cleanBase = baseUrl.replace(/\/$/, "");
  const webhookUrl = `${cleanBase}/api/telegram-webhook`;
  const webAppUrl = `${cleanBase}/?lang=qr`;
  const setHookRes = await callTelegramApi("setWebhook", {
    url: webhookUrl,
    allowed_updates: ["message", "callback_query"],
    drop_pending_updates: false
  });
  const setMenuRes = await callTelegramApi("setChatMenuButton", {
    menu_button: {
      type: "web_app",
      text: "Menyu \u{1F370}",
      web_app: { url: webAppUrl }
    }
  });
  const setCommandsRes = await callTelegramApi("setMyCommands", {
    commands: [
      { command: "start", description: "Botn\u0131 qayta iske t\xFAsiriw / Botni ishga tushirish" },
      { command: "help", description: "Q\u0131sqa t\xFAsinik h\xE1m j\xE1rdem / Yordam" },
      { command: "lang", description: "Tildi saylaw / Tilni tanlash / Language" }
    ]
  });
  return {
    webhook: setHookRes,
    menuButton: setMenuRes,
    commands: setCommandsRes,
    webhookUrl,
    webAppUrl
  };
}
function getMainInlineKeyboard(lang = "qr") {
  const webAppTarget = `${WEB_APP_URL}/?lang=${lang}`;
  let openMenuLabel = "\u{1F370} Onlayn Menyudi ash\u0131w";
  let selectLangLabel = "\u{1F310} Tildi saylaw";
  let helpLabel = "\u2139\uFE0F J\xE1rdem";
  if (lang === "uz") {
    openMenuLabel = "\u{1F370} Onlayn Menyuni ochish";
    selectLangLabel = "\u{1F310} Tilni tanlash";
    helpLabel = "\u2139\uFE0F Yordam";
  } else if (lang === "ru") {
    openMenuLabel = "\u{1F370} \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u043D\u043B\u0430\u0439\u043D-\u043C\u0435\u043D\u044E";
    selectLangLabel = "\u{1F310} \u0421\u043C\u0435\u043D\u0438\u0442\u044C \u044F\u0437\u044B\u043A";
    helpLabel = "\u2139\uFE0F \u041F\u043E\u043C\u043E\u0449\u044C";
  } else if (lang === "en") {
    openMenuLabel = "\u{1F370} Open Online Menu";
    selectLangLabel = "\u{1F310} Language";
    helpLabel = "\u2139\uFE0F Help";
  }
  return {
    inline_keyboard: [
      [{ text: openMenuLabel, web_app: { url: webAppTarget } }],
      [
        { text: selectLangLabel, callback_data: "open_lang" },
        { text: helpLabel, callback_data: "open_help" }
      ]
    ]
  };
}
function getLangSelectInlineKeyboard() {
  return {
    inline_keyboard: [
      [
        { text: "Qaraqalpaqsha", callback_data: "set_lang_qr" },
        { text: "O'zbekcha", callback_data: "set_lang_uz" }
      ],
      [
        { text: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439", callback_data: "set_lang_ru" },
        { text: "English", callback_data: "set_lang_en" }
      ]
    ]
  };
}
function getStartMessage(userName, lang = "qr") {
  if (lang === "uz") {
    return `Salom, <b>${userName}</b>! Cake Bumer botimizga xush kelibsiz! \u{1F370}

Ushbu bot orqali kafemizning barcha shirinliklari, tortlari va qahvalarini onlayn menyudan ko'rib, tez buyurtma berishingiz mumkin.

\u{1F4CC} <b>Buyruqlar:</b>
\u2022 /start \u2014 botni qayta ishga tushiradi
\u2022 /help \u2014 qisqa tushuntirish va yordam beradi
\u2022 /lang \u2014 tilni tanlash (QR / UZ / RU / EN)

\u{1F447} <b>Onlayn menyuni ochish uchun quyidagi tugmani bosing:</b>`;
  } else if (lang === "ru") {
    return `\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435, <b>${userName}</b>! \u0414\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 \u043D\u0430\u0448 \u0431\u043E\u0442 Cake Bumer! \u{1F370}

\u0427\u0435\u0440\u0435\u0437 \u044D\u0442\u043E\u0442 \u0431\u043E\u0442 \u0432\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u043D\u043B\u0430\u0439\u043D-\u043C\u0435\u043D\u044E \u0432\u0441\u0435\u0445 \u043D\u0430\u0448\u0438\u0445 \u0434\u0435\u0441\u0435\u0440\u0442\u043E\u0432, \u0442\u043E\u0440\u0442\u043E\u0432 \u0438 \u043A\u043E\u0444\u0435 \u0438 \u0431\u044B\u0441\u0442\u0440\u043E \u043E\u0444\u043E\u0440\u043C\u0438\u0442\u044C \u0437\u0430\u043A\u0430\u0437.

\u{1F4CC} <b>\u041A\u043E\u043C\u0430\u043D\u0434\u044B:</b>
\u2022 /start \u2014 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0431\u043E\u0442\u0430
\u2022 /help \u2014 \u043A\u0440\u0430\u0442\u043A\u0430\u044F \u0441\u043F\u0440\u0430\u0432\u043A\u0430 \u0438 \u043F\u043E\u043C\u043E\u0449\u044C
\u2022 /lang \u2014 \u0432\u044B\u0431\u043E\u0440 \u044F\u0437\u044B\u043A\u0430 (QR / UZ / RU / EN)

\u{1F447} <b>\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u043D\u043B\u0430\u0439\u043D-\u043C\u0435\u043D\u044E:</b>`;
  } else if (lang === "en") {
    return `Hello, <b>${userName}</b>! Welcome to our Cake Bumer bot! \u{1F370}

Here you can browse our full online menu of desserts, signature cakes, and coffee and place orders easily.

\u{1F4CC} <b>Commands:</b>
\u2022 /start \u2014 restarts the bot
\u2022 /help \u2014 gives a short guide and help
\u2022 /lang \u2014 change language (QR / UZ / RU / EN)

\u{1F447} <b>Tap the button below to open the online menu:</b>`;
  }
  return `S\xE1lem, <b>${userName}</b>! Cake Bumer bot\u0131m\u0131z\u01F5a xosh keldi\u0144iz! \u{1F370}

Bul bot arqal\u0131 kafemizdi\u0144 barl\u0131q shiyrinlikleri, tortlar\u0131 h\xE1m kofelerin onlayn menyudan k\xF3rip, tez buy\u0131rtpa bere alas\u0131z.

\u{1F4CC} <b>Buyr\u0131qlar:</b>
\u2022 /start \u2014 botn\u0131 qayta iske t\xFAsiredi
\u2022 /help \u2014 q\u0131sqa t\xFAsinik h\xE1m j\xE1rdem beredi
\u2022 /lang \u2014 tildi saylaw (QR / UZ / RU / EN)

\u{1F447} <b>Onlayn menyudi ash\u0131w ush\u0131n t\xF3mendegi t\xFAymeni bas\u0131\u0144:</b>`;
}
function getHelpMessage(lang = "qr") {
  if (lang === "uz") {
    return `\u2139\uFE0F <b>Cake Bumer boti \u2014 Qisqa tushuntirish:</b>

\u2022 <b>/start</b> \u2014 botni qayta ishga tushiradi va asosiy menyu tugmasini chiqaradi.
\u2022 <b>/help</b> \u2014 bot qanday ishlashi haqida qisqa ma'lumot beradi.
\u2022 <b>/lang</b> \u2014 interfeys tilini (Qaraqalpaqsha, O'zbekcha, \u0420\u0443\u0441\u0441\u043A\u0438\u0439, English) o'zgartiradi.

\u{1F370} <b>Onlayn Menyu</b> tugmasi orqali barcha shirinliklar narxi, tarkibi va kaloriyasini ko'rib, to'g'ridan-to'g'ri buyurtma berishingiz, ofitsiant chaqirishingiz va hisob so'rashingiz mumkin.

\u{1F4CD} Manzil: Nukus shahri, Cake Bumer Dessert Caf\xE9.`;
  } else if (lang === "ru") {
    return `\u2139\uFE0F <b>\u0411\u043E\u0442 Cake Bumer \u2014 \u041A\u0440\u0430\u0442\u043A\u0430\u044F \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F:</b>

\u2022 <b>/start</b> \u2014 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u0431\u043E\u0442\u0430 \u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u0435\u043D\u044E.
\u2022 <b>/help</b> \u2014 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043A\u0440\u0430\u0442\u043A\u043E\u0435 \u0440\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E \u043F\u043E \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u044F\u043C \u0431\u043E\u0442\u0430.
\u2022 <b>/lang</b> \u2014 \u0441\u043C\u0435\u043D\u0430 \u044F\u0437\u044B\u043A\u0430 (Qaraqalpaqsha, O'zbekcha, \u0420\u0443\u0441\u0441\u043A\u0438\u0439, English).

\u{1F370} \u0427\u0435\u0440\u0435\u0437 \u043A\u043D\u043E\u043F\u043A\u0443 <b>\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u043D\u043B\u0430\u0439\u043D-\u043C\u0435\u043D\u044E</b> \u0432\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0435\u0441\u0435\u0440\u0442\u044B, \u043E\u0444\u043E\u0440\u043C\u0438\u0442\u044C \u0437\u0430\u043A\u0430\u0437, \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u043E\u0444\u0438\u0446\u0438\u0430\u043D\u0442\u0430 \u0438 \u0437\u0430\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0441\u0447\u0435\u0442.

\u{1F4CD} \u0410\u0434\u0440\u0435\u0441: \u0433. \u041D\u0443\u043A\u0443\u0441, Cake Bumer Dessert Caf\xE9.`;
  } else if (lang === "en") {
    return `\u2139\uFE0F <b>Cake Bumer Bot \u2014 Quick Guide:</b>

\u2022 <b>/start</b> \u2014 restarts the bot and shows the menu button.
\u2022 <b>/help</b> \u2014 gives a brief explanation of how the bot works.
\u2022 <b>/lang</b> \u2014 switch language (Qaraqalpaqsha, O'zbekcha, \u0420\u0443\u0441\u0441\u043A\u0438\u0439, English).

\u{1F370} Tap <b>Open Online Menu</b> below to explore desserts, place orders, call a waiter, or request your bill.

\u{1F4CD} Location: Nukus city, Cake Bumer Dessert Caf\xE9.`;
  }
  return `\u2139\uFE0F <b>Cake Bumer bot\u0131 \u2014 Q\u0131sqa t\xFAsinik:</b>

\u2022 <b>/start</b> \u2014 botn\u0131 qayta iske t\xFAsiredi h\xE1m menyu t\xFAymesin k\xF3rsetedi.
\u2022 <b>/help</b> \u2014 bot qalay islewi haqq\u0131nda q\u0131sqa m\xE1limleme beredi.
\u2022 <b>/lang</b> \u2014 bot tilin (Qaraqalpaqsha, O'zbekcha, \u0420\u0443\u0441\u0441\u043A\u0438\u0439, English) \xF3zgertedi.

\u{1F370} <b>Onlayn Menyudi ash\u0131w</b> t\xFAymesi arqal\u0131 barl\u0131q shiyrinliklerdi\u0144 bahas\u0131n, quram\u0131n k\xF3rip, buy\u0131rtpa beriw, ofitsiant shaq\u0131r\u0131w h\xE1m esap soraw m\xFAmkin.

\u{1F4CD} M\xE1nzilimiz: N\xF3kis qalas\u0131, Cake Bumer Dessert Caf\xE9.`;
}
async function handleTelegramUpdate(update) {
  if (!update) return;
  try {
    if (update.message) {
      const msg = update.message;
      const chatId = msg.chat?.id;
      const from = msg.from;
      if (!chatId || !from) return;
      const userId = from.id;
      const rawName = from.username ? `@${from.username}` : [from.first_name, from.last_name].filter(Boolean).join(" ") || "Miyhman";
      const safeName = rawName.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const existingUser = await getTelegramUser(userId);
      const userLang = existingUser?.lang || "qr";
      const text = (msg.text || "").trim();
      if (text === "/admin" || text.startsWith("/admin ")) {
        if (ADMIN_ID && String(userId) === String(ADMIN_ID)) {
          const adminUrl = `${WEB_APP_URL}/?admin=true&lang=${userLang}`;
          const adminText = userLang === "qr" ? `\u{1F451} <b>Admin Paneli \u2014 Cake Bumer</b>

S\xE1lem, <b>${safeName}</b>! Siz sistem administrator\u0131s\u0131z.
T\xF3mendegi t\xFAyme arqal\u0131 Admin Panelge kirip, barl\u0131q buy\u0131rtpalar, ofitsiant shaq\u0131r\u0131wlar\u0131, stollar QR-kodlar\u0131, statistika h\xE1m menyudi basqara alas\u0131z.

\u{1F447} Admin paneldi ash\u0131w ush\u0131n t\xF3mendegi t\xFAymeni bas\u0131\u0144:` : userLang === "ru" ? `\u{1F451} <b>\u041F\u0430\u043D\u0435\u043B\u044C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430 \u2014 Cake Bumer</b>

\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435, <b>${safeName}</b>! \u0412\u044B \u044F\u0432\u043B\u044F\u0435\u0442\u0435\u0441\u044C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0441\u0438\u0441\u0442\u0435\u043C\u044B.
\u041F\u043E \u043A\u043D\u043E\u043F\u043A\u0435 \u043D\u0438\u0436\u0435 \u0432\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u0432 \u043F\u0430\u043D\u0435\u043B\u044C \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0437\u0430\u043A\u0430\u0437\u0430\u043C\u0438, \u0432\u044B\u0437\u043E\u0432\u0430\u043C\u0438 \u043E\u0444\u0438\u0446\u0438\u0430\u043D\u0442\u0430, \u0441\u0442\u043E\u043B\u0430\u043C\u0438, \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u043E\u0439 \u0438 \u043C\u0435\u043D\u044E \u0434\u0435\u0441\u0435\u0440\u0442\u043E\u0432.

\u{1F447} \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430:` : userLang === "en" ? `\u{1F451} <b>Admin Panel \u2014 Cake Bumer</b>

Hello, <b>${safeName}</b>! You are a system administrator.
Tap below to open the Admin Panel and manage orders, waiter calls, tables, statistics, and menu items.

\u{1F447} Tap below to open Admin Panel:` : `\u{1F451} <b>Admin Paneli \u2014 Cake Bumer</b>

Salom, <b>${safeName}</b>! Siz tizim administratorisiz.
Quyidagi tugma orqali Admin Panelga kirib, barcha buyurtmalar, ofitsiant chaqiruvlari, stollar QR-kodlari, statistika va menyuni boshqarishingiz mumkin.

\u{1F447} Admin panelni ochish uchun quyidagi tugmani bosing:`;
          await sendTelegramMessage(chatId, adminText, {
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: userLang === "qr" ? "\u{1F451} Admin Paneldi ash\u0131w" : userLang === "ru" ? "\u{1F451} \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C" : userLang === "en" ? "\u{1F451} Open Admin Panel" : "\u{1F451} Admin Panelni ochish",
                    web_app: { url: adminUrl }
                  }
                ]
              ]
            }
          });
          return;
        }
      }
      if (text.startsWith("/start") || text.startsWith("/admin") || msg.contact) {
        const welcomeText = getStartMessage(safeName, userLang);
        const clearMsgId = await sendKeyboardRemovalMarker(chatId);
        await Promise.all([
          clearMsgId ? callTelegramApi("deleteMessage", { chat_id: chatId, message_id: clearMsgId }) : Promise.resolve(),
          sendTelegramMessage(chatId, welcomeText, {
            reply_markup: getMainInlineKeyboard(userLang)
          }),
          saveTelegramUser({
            id: userId,
            first_name: from.first_name,
            last_name: from.last_name,
            username: from.username,
            lang: userLang
          })
        ]);
        return;
      }
      if (text.startsWith("/help") || text.includes("Yordam") || text.includes("J\xE1rdem") || text.includes("\u041F\u043E\u043C\u043E\u0449\u044C") || text.includes("Help")) {
        const helpText = getHelpMessage(userLang);
        await sendTelegramMessage(chatId, helpText, {
          reply_markup: getMainInlineKeyboard(userLang)
        });
        return;
      }
      if (text.startsWith("/lang") || text.includes("Tilni tanlash") || text.includes("Tildi saylaw") || text.includes("\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u044F\u0437\u044B\u043A") || text.includes("Select Language") || text.includes("Til")) {
        await sendTelegramMessage(
          chatId,
          `\u{1F310} <b>Tildi sayla\u0144 / Tilni tanlang / \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044F\u0437\u044B\u043A / Select language:</b>`,
          {
            reply_markup: getLangSelectInlineKeyboard()
          }
        );
        return;
      }
      const fallbackPrompt = getStartMessage(safeName, userLang);
      await sendTelegramMessage(chatId, fallbackPrompt, {
        reply_markup: getMainInlineKeyboard(userLang)
      });
      return;
    }
    if (update.callback_query) {
      const cb = update.callback_query;
      const cbId = cb.id;
      const data = cb.data || "";
      const chatId = cb.message?.chat?.id;
      const messageId = cb.message?.message_id;
      const from = cb.from;
      if (!chatId || !from) {
        await answerCallbackQuery(cbId);
        return;
      }
      const rawName = from.username ? `@${from.username}` : [from.first_name, from.last_name].filter(Boolean).join(" ") || "Miyhman";
      const safeName = rawName.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const existingUser = await getTelegramUser(from.id);
      const userLang = existingUser?.lang || "qr";
      if (data === "open_lang") {
        await Promise.all([
          answerCallbackQuery(cbId),
          sendTelegramMessage(
            chatId,
            `\u{1F310} <b>Tildi sayla\u0144 / Tilni tanlang / \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044F\u0437\u044B\u043A / Select language:</b>`,
            {
              reply_markup: getLangSelectInlineKeyboard()
            }
          )
        ]);
        return;
      }
      if (data === "open_help") {
        const helpText = getHelpMessage(userLang);
        await Promise.all([
          answerCallbackQuery(cbId),
          sendTelegramMessage(chatId, helpText, {
            reply_markup: getMainInlineKeyboard(userLang)
          })
        ]);
        return;
      }
      if (data.startsWith("set_lang_")) {
        const newLang = data.replace("set_lang_", "");
        let ack = "Til tab\u0131sl\u0131 \xF3zgertildi!";
        if (newLang === "uz") ack = "Til muvaffaqiyatli o'zgartirildi!";
        else if (newLang === "ru") ack = "\u042F\u0437\u044B\u043A \u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D!";
        else if (newLang === "en") ack = "Language changed successfully!";
        const startMsg = getStartMessage(safeName, newLang);
        const updateAction = messageId ? editTelegramMessage(chatId, messageId, `\u2705 ${ack}

${startMsg}`, {
          reply_markup: getMainInlineKeyboard(newLang)
        }) : sendTelegramMessage(chatId, `\u2705 ${ack}

${startMsg}`, {
          reply_markup: getMainInlineKeyboard(newLang)
        });
        await Promise.all([
          answerCallbackQuery(cbId, ack, false),
          updateAction,
          saveTelegramUser({
            id: from.id,
            first_name: from.first_name,
            last_name: from.last_name,
            username: from.username,
            lang: newLang
          })
        ]);
        return;
      }
      await answerCallbackQuery(cbId);
    }
  } catch (err) {
    console.error("[Telegram Update Processing Error]:", err);
  }
}

// server.ts
var app = express();
var PORT = Number(process.env.PORT) || 3e3;
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));
var UPLOADS_DIR = process.env.VERCEL ? path.join("/tmp", "uploads") : path.join(process.cwd(), "public", "uploads");
try {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
} catch (e) {
  console.warn("Could not create uploads dir:", e);
}
app.use("/uploads", express.static(UPLOADS_DIR));
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    database: "Neon PostgreSQL",
    time: (/* @__PURE__ */ new Date()).toISOString()
  });
});
app.get("/api/sync", async (req, res) => {
  try {
    const data = await getSyncData();
    res.json(data);
  } catch (err) {
    console.error("Error in /api/sync:", err);
    res.status(500).json({ error: "Sync failed", details: err?.message });
  }
});
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await getOrders();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});
app.post("/api/orders", async (req, res) => {
  const newOrder = req.body;
  if (!newOrder || !newOrder.tableNumber) {
    return res.status(400).json({ error: "Invalid order data" });
  }
  const order = {
    ...newOrder,
    id: newOrder.id || `ORD-${Math.floor(1e5 + Math.random() * 9e5)}`,
    createdAt: newOrder.createdAt || (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    status: newOrder.status || "preparing",
    timestamp: Date.now()
  };
  try {
    const saved = await createOrder(order);
    console.log(`[ORDER CREATED IN NEON] Table ${saved.tableNumber} - Order ID: ${saved.id} - Total: ${saved.totalAmount} UZS`);
    res.status(201).json(saved);
  } catch (err) {
    console.error("Failed to create order:", err);
    res.status(500).json({ error: "Failed to save order in database" });
  }
});
app.patch("/api/orders/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updated = await updateOrderStatus(id, status);
    if (!updated) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(updated);
  } catch (err) {
    console.error("Failed to update order status:", err);
    res.status(500).json({ error: "Failed to update order status" });
  }
});
app.delete("/api/orders/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await deleteOrder(id);
    res.json({ success: true, message: "Order removed from Neon" });
  } catch (err) {
    console.error("Failed to delete order:", err);
    res.status(500).json({ error: "Failed to delete order" });
  }
});
app.get("/api/waiter-calls", async (req, res) => {
  try {
    const calls = await getWaiterCalls();
    res.json(calls);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch waiter calls" });
  }
});
app.post("/api/waiter-calls", async (req, res) => {
  const { tableNumber, type } = req.body;
  if (!tableNumber) {
    return res.status(400).json({ error: "tableNumber is required" });
  }
  const call = {
    id: `call-${Date.now()}`,
    tableNumber: String(tableNumber),
    timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    type: type || "waiter",
    status: "active"
  };
  try {
    const saved = await createWaiterCall(call);
    console.log(`[WAITER CALL IN NEON] Table ${saved.tableNumber} - Type: ${saved.type}`);
    res.status(201).json(saved);
  } catch (err) {
    console.error("Failed to create waiter call:", err);
    res.status(500).json({ error: "Failed to save waiter call" });
  }
});
app.patch("/api/waiter-calls/table/:tableNumber/resolve", async (req, res) => {
  const { tableNumber } = req.params;
  const { type } = req.query;
  try {
    const resolvedCalls = await resolveWaiterCallsByTable(
      tableNumber,
      type || "waiter"
    );
    console.log(`[WAITER BATCH RESOLVED] Table ${tableNumber} - ${resolvedCalls.length} calls resolved`);
    res.json({ success: true, count: resolvedCalls.length, calls: resolvedCalls });
  } catch (err) {
    console.error("Failed to batch resolve waiter calls:", err);
    res.status(500).json({ error: "Failed to batch resolve waiter calls" });
  }
});
app.patch("/api/waiter-calls/:id/resolve", async (req, res) => {
  const { id } = req.params;
  try {
    const call = await resolveWaiterCall(id);
    res.json({ success: true, call });
  } catch (err) {
    res.status(500).json({ error: "Failed to resolve waiter call" });
  }
});
app.delete("/api/waiter-calls/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await deleteWaiterCall(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete waiter call" });
  }
});
app.post("/api/upload", async (req, res) => {
  try {
    const { filename, data } = req.body;
    if (!data) {
      return res.status(400).json({ error: "No image data provided" });
    }
    let mimeType = "image/jpeg";
    let ext = "jpg";
    let rawBase64 = data;
    const match = data.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
    if (match) {
      mimeType = match[1];
      rawBase64 = match[2];
      ext = mimeType.split("/")[1] === "jpeg" ? "jpg" : mimeType.split("/")[1] || "jpg";
    } else if (filename && filename.includes(".")) {
      ext = filename.split(".").pop() || "jpg";
      mimeType = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
    }
    const uniqueId = `food-${Date.now()}-${Math.floor(Math.random() * 1e4)}.${ext}`;
    await saveImage(uniqueId, mimeType, rawBase64);
    try {
      const targetFile = path.join(UPLOADS_DIR, uniqueId);
      fs.writeFileSync(targetFile, Buffer.from(rawBase64, "base64"));
    } catch (e) {
    }
    console.log(`[LAPTOP IMAGE SAVED IN NEON DB] /api/images/${uniqueId}`);
    res.json({ success: true, url: `/api/images/${uniqueId}` });
  } catch (err) {
    console.error("Failed to save uploaded image:", err);
    res.status(500).json({ error: "Failed to save image", details: err?.message });
  }
});
app.get("/api/images/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const img = await getImage(id);
    if (!img) {
      const localFile = path.join(UPLOADS_DIR, id);
      if (fs.existsSync(localFile)) {
        return res.sendFile(localFile);
      }
      return res.status(404).send("Image not found");
    }
    const buffer = Buffer.from(img.data, "base64");
    res.setHeader("Content-Type", img.mimeType || "image/jpeg");
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.send(buffer);
  } catch (err) {
    console.error("Failed to serve image:", err);
    res.status(500).send("Error serving image");
  }
});
app.get("/uploads/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const img = await getImage(id);
    if (img) {
      const buffer = Buffer.from(img.data, "base64");
      res.setHeader("Content-Type", img.mimeType || "image/jpeg");
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      return res.send(buffer);
    }
    const localFile = path.join(UPLOADS_DIR, id);
    if (fs.existsSync(localFile)) {
      return res.sendFile(localFile);
    }
    res.status(404).send("Image not found");
  } catch (err) {
    res.status(404).send("Not found");
  }
});
app.get("/api/foods", async (req, res) => {
  try {
    const foods = await getFoods();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch foods" });
  }
});
app.post("/api/foods", async (req, res) => {
  const item = req.body;
  if (!item || !item.id) {
    return res.status(400).json({ error: "Invalid food item data" });
  }
  try {
    const saved = await addFood(item);
    console.log(`[FOOD ADDED IN NEON] ${item.title?.qr || item.title?.uz || item.id}`);
    res.status(201).json(saved);
  } catch (err) {
    console.error("Failed to add food:", err);
    res.status(500).json({ error: "Failed to save food" });
  }
});
app.put("/api/foods/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const updated = await updateFood(id, req.body);
    if (!updated) {
      return res.status(404).json({ error: "Food item not found" });
    }
    console.log(`[FOOD UPDATED IN NEON] ${id}`);
    res.json(updated);
  } catch (err) {
    console.error("Failed to update food:", err);
    res.status(500).json({ error: "Failed to update food" });
  }
});
app.delete("/api/foods/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await deleteFood(id);
    console.log(`[FOOD DELETED IN NEON] ${id}`);
    res.json({ success: true, id });
  } catch (err) {
    console.error("Failed to delete food:", err);
    res.status(500).json({ error: "Failed to delete food" });
  }
});
app.post("/api/foods/sync-all", async (req, res) => {
  const foods = req.body;
  if (Array.isArray(foods)) {
    try {
      for (const food of foods) {
        if (food && food.id) {
          await addFood(food);
        }
      }
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: "Failed to sync foods" });
    }
  } else {
    res.status(400).json({ error: "Expected array of foods" });
  }
});
app.get("/api/settings", async (req, res) => {
  try {
    const settings = await getSettings();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch settings" });
  }
});
app.put("/api/settings", async (req, res) => {
  try {
    const settings = await updateSettings(req.body);
    console.log(`[SETTINGS UPDATED IN NEON]`, settings);
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: "Failed to update settings" });
  }
});
app.get("/api/tables", async (req, res) => {
  try {
    const tables = await getTables();
    res.json(tables);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tables" });
  }
});
app.post("/api/tables", async (req, res) => {
  const { tableNumber } = req.body;
  if (!tableNumber) {
    return res.status(400).json({ error: "tableNumber is required" });
  }
  try {
    const tables = await addTable(String(tableNumber));
    console.log(`[TABLE ADDED TO NEON DB] Stol \u2116${tableNumber}`);
    res.status(201).json({ success: true, tables });
  } catch (err) {
    console.error("Failed to add table:", err);
    res.status(500).json({ error: "Failed to add table" });
  }
});
app.post("/api/tables/batch", async (req, res) => {
  const { tables } = req.body;
  if (!Array.isArray(tables)) {
    return res.status(400).json({ error: "Expected array of table numbers" });
  }
  try {
    const saved = await setTablesBatch(tables);
    console.log(`[TABLES BATCH SAVED IN NEON DB] Count: ${saved.length}`);
    res.json({ success: true, tables: saved });
  } catch (err) {
    console.error("Failed to save tables batch:", err);
    res.status(500).json({ error: "Failed to save tables batch" });
  }
});
app.delete("/api/tables/:tableNumber", async (req, res) => {
  const { tableNumber } = req.params;
  try {
    const tables = await deleteTable(decodeURIComponent(tableNumber));
    console.log(`[TABLE DELETED FROM NEON DB] Stol \u2116${tableNumber}`);
    res.json({ success: true, tables });
  } catch (err) {
    console.error("Failed to delete table:", err);
    res.status(500).json({ error: "Failed to delete table" });
  }
});
app.post("/api/telegram-webhook", async (req, res) => {
  try {
    await handleTelegramUpdate(req.body);
  } catch (err) {
    console.error("[TELEGRAM WEBHOOK ERROR]:", err);
  } finally {
    res.status(200).json({ ok: true });
  }
});
app.get("/api/telegram-webhook", (req, res) => {
  res.json({
    status: "ok",
    bot: "@QRmenu2026bot",
    webAppUrl: WEB_APP_URL,
    time: (/* @__PURE__ */ new Date()).toISOString()
  });
});
app.post("/api/telegram/verify-admin", (req, res) => {
  try {
    const { initData } = req.body || {};
    if (!initData || !TELEGRAM_BOT_TOKEN || !ADMIN_ID) {
      return res.json({ authorized: false });
    }
    const params = new URLSearchParams(initData);
    const hash = params.get("hash");
    if (!hash) {
      return res.json({ authorized: false });
    }
    params.delete("hash");
    const dataCheckString = Array.from(params.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join("\n");
    const secretKey = crypto.createHmac("sha256", "WebAppData").update(TELEGRAM_BOT_TOKEN).digest();
    const expectedHash = crypto.createHmac("sha256", secretKey).update(dataCheckString).digest("hex");
    if (expectedHash !== hash) {
      return res.json({ authorized: false });
    }
    const userRaw = params.get("user");
    if (!userRaw) {
      return res.json({ authorized: false });
    }
    const user = JSON.parse(userRaw);
    const isAdmin = String(user?.id) === String(ADMIN_ID);
    return res.json({ authorized: isAdmin });
  } catch (err) {
    console.error("[TELEGRAM ADMIN VERIFY ERROR]:", err);
    return res.json({ authorized: false });
  }
});
app.get("/api/telegram/setup", async (req, res) => {
  try {
    const host = req.headers.host;
    const protocol = req.headers["x-forwarded-proto"] || req.protocol || "https";
    const baseUrl = host?.includes("vercel.app") ? `https://${host}` : WEB_APP_URL;
    const result = await setupTelegramWebhook(baseUrl);
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: "Failed to setup webhook", details: err?.message });
  }
});
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    app.use("*", async (req, res, next) => {
      const url = req.originalUrl;
      if (url.startsWith("/api/")) {
        return next();
      }
      try {
        let template = fs.readFileSync(path.resolve(process.cwd(), "index.html"), "utf-8");
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`
\u{1F680} Qaraqalpaq Menu Server (Neon PostgreSQL) muvaffaqiyatli ishga tushdi:`);
    console.log(`   \u279C Local:    http://localhost:${PORT}/`);
    console.log(`   \u279C Local IP: http://127.0.0.1:${PORT}/`);
    console.log(`   \u279C Tarmoq:   http://0.0.0.0:${PORT}/
`);
  });
  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`\u26A0\uFE0F Diqqat: Port ${PORT} band! Boshqa port berish uchun PORT=3001 kabi ishga tushiring.`);
    } else {
      console.error("Serverda xatolik yuz berdi:", err);
    }
  });
}
if (process.env.VERCEL !== "1") {
  start().catch((err) => {
    console.error("Failed to start server:", err);
  });
}
var server_default = app;
export {
  server_default as default
};
