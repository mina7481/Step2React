import type { User } from "./type";

export const users: User[] = [
  {
    id: 1,
    name: "رضا محمدی",
    age: 32,
    isActive: true,
    joinDate: "2022-03-15",
    skills: ["React", "TypeScript", "Node.js"],
    email: "r.mohammadi@example.com",
    salary: 50000000
  },
  {
    id: 2,
    name: "فاطمه کریمی",
    age: 28,
    isActive: false,
    address: {
      city: "تهران",
      street: "جمهوری"
    },
    phone: "+989123456789",
    lastLogin: "2023-05-10T14:30:00Z"
  },
  {
    id: 3,
    name: "علی احمدی",
    age: 35,
    isActive: true,
    role: "توسعه دهنده ارشد",
    teamSize: 5,
    isManager: true,
    certifications: ["AWS Certified", "Scrum Master"]
  },
  {
    id: 4,
    name: "نرگس رضایی",
    age: 26,
    isActive: true,
    education: "کارشناسی ارشد مهندسی نرم افزار",
    grades: [18.5, 19.25, 17.75],
    preferences: {
      theme: "dark",
      language: "فارسی"
    }
  },
  {
    id: 5,
    name: "امیرحسین نجفی",
    age: 30,
    isActive: true,
    projects: [
      {
        title: "سیستم مدیریت فروش",
        completed: true
      },
      {
        title: "اپلیکیشن موبایل",
        completed: false
      }
    ],
    status: "فعال",
    lastPromotion: "2023-01-15",
    rating: 4.8
  }
];