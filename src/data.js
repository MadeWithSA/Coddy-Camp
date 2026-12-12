export const SITE_PAGES = [
  { to: '/', label: 'Bosh sahifa' },
  { to: '/courses', label: 'Kurslar' },
  { to: '/coinshop', label: 'Coinshop' },
  { to: '/about', label: 'Biz haqimizda' },
  { to: '/contact', label: "Bog'lanish" },
]

export const ADMIN_PAGES = [
  { to: '/admin', icon: '🏠', short: 'Bosh', label: 'Bosh sahifa', end: true },
  { to: '/admin/courses', icon: '📚', short: 'Kurslar', label: "Kurslar ro'yxati" },
  { to: '/admin/groups', icon: '👥', short: 'Guruhlar', label: "Guruhlar ro'yxati" },
  { to: '/admin/students', icon: '🎓', short: "O'quvchi", label: "O'quvchilar ro'yxati" },
  { to: '/admin/payments', icon: '💳', short: "To'lov", label: "To'lovlar" },
]

export const COURSES = [
  { icon: '🎮', name: 'Roblox Game Dev', img: 'courses/roblox.jpg', age: '7-10 yosh', desc: "Birinchi o'yinni o'zingiz yarating va dasturlashga qadam qo'ying.", tags: ['Lua', 'Roblox Studio'], price: '450 000' },
  { icon: '🐍', name: 'Python', img: 'courses/python.jpg', age: '10-14 yosh', desc: "Eng mashhur dasturlash tilini noldan boshlab o'rganing.", tags: ['Python', 'Algoritmlar'], price: '500 000' },
  { icon: '🌐', name: 'Web dasturlash', img: 'courses/web.jpg', age: '11-17 yosh', desc: "HTML, CSS va JavaScript yordamida o'z saytingizni yarating.", tags: ['HTML', 'CSS', 'JS'], price: '500 000' },
  { icon: '📱', name: 'Mobil ilovalar', img: 'courses/mobil.jpg', age: '12-17 yosh', desc: "Android va iOS uchun ilovalar yaratish asoslari.", tags: ['Flutter', 'Dart'], price: '550 000' },
  { icon: '🎨', name: 'Grafik dizayn', img: 'courses/dizayn.jpg', age: '9-15 yosh', desc: 'Figma va Photoshop bilan kreativ loyihalar yarating.', tags: ['Figma', 'Photoshop'], price: '450 000' },
  { icon: '🤖', name: 'Robototexnika', img: 'courses/robot.jpg', age: '7-12 yosh', desc: "Robotlarni yig'ing, dasturlang va musobaqalarda qatnashing.", tags: ['Arduino', 'Sensorlar'], price: '500 000' },
  { icon: '🧠', name: "Sun'iy intellekt", img: 'courses/ai.jpg', age: '13-17 yosh', desc: "AI va mashinali o'rganish dunyosiga kirish.", tags: ['Python', 'AI tools'], price: '600 000' },
  { icon: '🎬', name: 'Video montaj', img: 'courses/video.jpg', age: '9-15 yosh', desc: 'Kontent yaratish va professional montaj sirlari.', tags: ['CapCut', 'Premiere'], price: '400 000' },
]

export const SHOP = [
  { icon: '🎒', name: 'CoddyCamp ryukzak', price: 500 },
  { icon: '👕', name: 'Futbolka', price: 350 },
  { icon: '🧢', name: 'Kepka', price: 250 },
  { icon: '✏️', name: "Qalam to'plami", price: 80 },
  { icon: '🎧', name: 'Quloqchin', price: 900 },
  { icon: '🍿', name: 'Popkorn party', price: 150 },
  { icon: '📓', name: 'Daftar', price: 60 },
  { icon: '🏅', name: 'Maxsus medal', price: 400 },
]

// ---- Admin demo ma'lumotlari: status = [matn, rang] (ok | warn | bad) ----
export const ADMIN_COURSES = {
  heads: ['Kurs', 'Yosh', 'Davomiyligi', "Narxi (so'm/oy)", "O'quvchilar", 'Holati'],
  addLabel: "Kurs qo'shish",
  statuses: [['Faol','ok'],['Yangi','warn'],['Yopilgan','bad']],
  rows: [
    ['Roblox Game Dev', '7-10', '6 oy', '450 000', '18', ['Faol', 'ok']],
    ['Python', '10-14', '8 oy', '500 000', '32', ['Faol', 'ok']],
    ['Web dasturlash', '11-17', '8 oy', '500 000', '29', ['Faol', 'ok']],
    ['Mobil ilovalar', '12-17', '8 oy', '550 000', '14', ['Faol', 'ok']],
    ['Grafik dizayn', '9-15', '6 oy', '450 000', '21', ['Faol', 'ok']],
    ['Robototexnika', '7-12', '6 oy', '500 000', '17', ['Faol', 'ok']],
    ["Sun'iy intellekt", '13-17', '6 oy', '600 000', '9', ['Yangi', 'warn']],
    ['Video montaj', '9-15', '4 oy', '400 000', '11', ['Faol', 'ok']],
  ],
}

export const ADMIN_GROUPS = {
  heads: ['Guruh', 'Kurs', 'Ustoz', 'Jadval', "O'quvchilar", 'Filial'],
  addLabel: "Guruh qo'shish",
  rows: [
    ['PY-101', 'Python', 'Aziz Karimov', 'Du/Chor/Ju 15:00', '14', 'Sebzor'],
    ['RB-203', 'Roblox Game Dev', 'Dilnoza Aliyeva', 'Se/Pay/Sha 10:00', '12', 'Sebzor'],
    ['WB-305', 'Web dasturlash', 'Jasur Toshmatov', 'Du/Chor/Ju 17:00', '10', 'Chilonzor'],
    ['GD-110', 'Grafik dizayn', 'Madina Rustamova', 'Se/Pay 16:00', '9', 'Yunusobod'],
    ['RT-207', 'Robototexnika', 'Bobur Ismoilov', 'Sha/Yak 11:00', '11', "Mirzo Ulug'bek"],
    ['AI-401', "Sun'iy intellekt", 'Aziz Karimov', 'Se/Pay 18:00', '8', 'Sebzor'],
  ],
}

export const ADMIN_STUDENTS = {
  heads: ['Ism familiya', 'Yosh', 'Kurs', 'Guruh', 'Telefon', 'Holati'],
  addLabel: "O'quvchi qo'shish",
  statuses: [['Faol','ok'],['Muzlatilgan','warn'],['Chiqib ketgan','bad']],
  rows: [
    ['Ibrohim', '12', 'Python', 'PY-101', '+998 90 123 45 67', ['Faol', 'ok']],
    ['Sardor Yusupov', '9', 'Roblox Game Dev', 'RB-203', '+998 91 234 56 78', ['Faol', 'ok']],
    ['Malika Nazarova', '14', 'Web dasturlash', 'WB-305', '+998 93 345 67 89', ['Faol', 'ok']],
    ['Omar Qodirov', '10', 'Grafik dizayn', 'GD-110', '+998 94 456 78 90', ['Muzlatilgan', 'warn']],
    ['Zarina Hasanova', '11', 'Robototexnika', 'RT-207', '+998 97 567 89 01', ['Faol', 'ok']],
    ['Timur Rahimov', '15', "Sun'iy intellekt", 'AI-401', '+998 88 678 90 12', ['Faol', 'ok']],
    ['Nodira Ergasheva', '8', 'Roblox Game Dev', 'RB-203', '+998 99 789 01 23', ['Chiqib ketgan', 'bad']],
  ],
}

export const ADMIN_PAYMENTS = {
  heads: ['ID', "O'quvchi", 'Kurs', "Summa (so'm)", 'Usul', 'Sana', 'Holati'],
  addLabel: "To'lov qo'shish",
  statuses: [["To'langan",'ok'],['Kutilmoqda','warn'],['Qarzdor','bad']],
  rows: [
    ['#1042', 'Ibrohim', 'Python', '500 000', 'Click', '12.12.2026', ["To'langan", 'ok']],
    ['#1041', 'Sardor Yusupov', 'Roblox Game Dev', '450 000', 'Naqd', '11.12.2026', ["To'langan", 'ok']],
    ['#1040', 'Malika Nazarova', 'Web dasturlash', '500 000', 'Payme', '10.12.2026', ["To'langan", 'ok']],
    ['#1039', 'Omar Qodirov', 'Grafik dizayn', '450 000', '—', '—', ['Kutilmoqda', 'warn']],
    ['#1038', 'Zarina Hasanova', 'Robototexnika', '500 000', 'Karta', '—', ['Qarzdor', 'bad']],
    ['#1037', 'Timur Rahimov', "Sun'iy intellekt", '600 000', 'Uzum', '08.12.2026', ["To'langan", 'ok']],
  ],
}
