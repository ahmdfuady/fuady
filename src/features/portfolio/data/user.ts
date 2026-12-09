import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Ahmad",
  lastName: "Fuady",
  displayName: "Ahmad Fuady",
  username: "fuady",
  gender: "male",
  pronouns: "he/him",

  bio: "I'm a Computer Science student focused on crafting modern front-end interfaces and functional ERP workflows. Experienced in Odoo configuration, data migration, and technical documentation, I enjoy turning complex business processes into intuitive digital solutions.",
  bioId:
    "Saya adalah mahasiswa Ilmu Komputer yang berfokus pada pengembangan antarmuka front-end modern serta alur kerja ERP yang fungsional. Dengan pengalaman dalam konfigurasi Odoo, migrasi data, dan penyusunan dokumentasi teknis, saya senang mengubah proses bisnis yang kompleks menjadi solusi digital yang intuitif..",

  flipSentences: [
    "Front-End Developer",
    "ERP Analyst",
    "Web Application Developer",
    "Computer Science Student",
    "Full Stack Developer",
  ],
  flipSentencesId: [
    "Pengembang Front-End",
    "analyst ERP",
    "Pengembang Aplikasi Web",
    "Mahasiswa Ilmu Komputer",
    "Pengembang Full Stack",
  ],

  address: "Indonesia",
  email: "ZnVhZHlhaG1hZDY5QGdtYWlsLmNvbQ==", // base64 of fuadyahmad69@gmail.com
  phone: "+62 895-6351-37292",
  website: "https://ahmadfuady.vercel.app",

  jobTitle: "Software Engineer & ERP Analyst",
  seoTitle: "Ahmad Fuady | Front-End Developer & ERP Analyst",
  seoDescription:
    "I'm Ahmad Fuady, a Software Engineer and ERP Analyst from Indonesia. I build practical software, data products, and machine learning systems.",

  jobs: [
    {
      title: "Functional ERP",
      company: "PT Ctech erp Indonesia",
      website: " ",
      experienceId: "Pengalaman Kerja",
    },
  ],

  about: `I'm a Computer Science student focused on crafting modern front-end interfaces and functional ERP workflows. Experienced in Odoo configuration, data migration, and technical documentation, I enjoy turning complex business processes into intuitive digital solutions.`,
  aboutId: `Saya adalah mahasiswa Ilmu Komputer yang berfokus pada pengembangan antarmuka front-end modern serta alur kerja ERP yang fungsional. Dengan pengalaman dalam konfigurasi Odoo, migrasi data, dan penyusunan dokumentasi teknis, saya senang mengubah proses bisnis yang kompleks menjadi solusi digital yang intuitif..`,

  avatar: "/image/profile.png",
  ogImage: "/image/og.png",
  sameAs: [
    "https://github.com/ahmdfuady",
    "https://www.linkedin.com/in/ahmad-fuady-0710552b8/",
  ],
  timeZone: "Asia/Jakarta",

  keywords: [
    "Firdaus Khotibul Zickrian",
    "zickrian",
    "Firdaus Khotibul Zickrian portfolio",
    "zickrian portfolio",
    "AI engineer Indonesia",
    "machine learning engineer Indonesia",
    "AI and machine learning",
    "full stack developer",
    "data products",
    "MLOps",
    "computer vision",
    "AI portfolio",
    "machine learning portfolio",
  ],

  // Full ISO 8601 datetimes: Schema.org dateCreated/dateModified expect a
  // time component, and date-only values trip up structured-data validators.
  dateCreated: "2023-11-01T00:00:00Z",
  dateModified: "2026-07-20T00:00:00Z",
}
