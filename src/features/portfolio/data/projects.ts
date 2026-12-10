import type { Project, ProjectCollaboration } from "../types/projects"

const COLLABORATION: Record<string, ProjectCollaboration> = {
  kasbonku: {
    ownership: "Team project",
    ownershipId: "Proyek Tim",
    label: "Team",
    team: "KasbonKu development team",
    role: "Frontend Modularization & Deployment Engineer",
    roleId: "Frontend Modularization & Deployment Engineer",
    contributions: [
      "Refactored and modularized the frontend codebase into clean, reusable React and TypeScript components for maintainability.",
      "Structured feature-based modules for credit tracking (kasbon), customer balances, cash-flow analytics, and WhatsApp reminder templates.",
      "Configured the Vite build pipeline and deployed the production web application on Vercel.",
    ],
    contributionsId: [
      "Melakukan refactoring dan modularisasi codebase frontend menjadi komponen React dan TypeScript yang rapi serta mudah dikelola.",
      "Menyusun struktur modul berbasis fitur untuk pencatatan piutang (kasbon), saldo pelanggan, analitik arus kas, dan template pengingat WhatsApp.",
      "Mengonfigurasi build pipeline Vite dan men-deploy aplikasi web produksi ke Vercel.",
    ],
  },
  "mechanic-pro-erp": {
    ownership: "Individual project",
    ownershipId: "Proyek Individu",
    label: "Individual",
    team: "Solo project",
    role: "Technical Workflow & Functional ERP Configurator",
    roleId: "Konfigurator Alur Kerja Teknis & Fungsional ERP",
    contributions: [
      "Configured end-to-end technical workflows for Used Car Inspection, Car Hunting (TCM), and Vehicle Delivery in Odoo.",
      "Customized form views, selection fields, stages, and automated transitions using Odoo Studio.",
      "Integrated Project, Field Service, and Quality Control modules to standardize operational handoffs.",
    ],
    contributionsId: [
      "Mengonfigurasi alur kerja teknis end-to-end untuk Inspeksi Mobil Bekas (Used Car Inspection), Car Hunting (TCM), dan Pengiriman Kendaraan (Vehicle Delivery) di Odoo.",
      "Menyesuaikan tampilan form, field pilihan, tahapan (stages), dan transisi otomatis menggunakan Odoo Studio.",
      "Mengintegrasikan modul Project, Field Service, dan Quality Control untuk menstandarkan serah terima operasional.",
    ],
  },
  sehatri: {
    ownership: "Individual project",
    ownershipId: "Proyek Individu",
    label: "Individual",
    team: "Solo project",
    role: "UI/UX Designer & Prototyper",
    roleId: "Desainer UI/UX & Prototyper",
    contributions: [
      "Designed an accessible mobile healthcare interface supporting NIK and email authentication for streamlined patient onboarding.",
      "Created user flows for healthcare facility queue registration, doctor consultation scheduling, medical records, and nearby hospital discovery.",
      "Built an interactive high-fidelity prototype in Figma.",
    ],
    contributionsId: [
      "Merancang antarmuka aplikasi kesehatan mobile yang mudah diakses dengan dukungan autentikasi NIK dan email untuk mempermudah pendaftaran pasien.",
      "Menyusun alur pengguna untuk pendaftaran antrean faskes, penjadwalan konsultasi dokter, rekam medis, dan pencarian rumah sakit terdekat.",
      "Membangun prototipe interaktif high-fidelity di Figma.",
    ],
  },
  educycle: {
    ownership: "Team project",
    ownershipId: "Proyek Tim",
    label: "Team",
    team: "EduCycle development team",
    role: "Frontend Developer",
    roleId: "Frontend Developer",
    contributions: [
      "Developed responsive user interfaces using React, Next.js, and Tailwind CSS based on the circular-economy educational donation design system.",
      "Implemented key user flows for donating educational goods, browsing available learning resources, and submitting recipient requests.",
      "Built interactive impact counters and clean component layouts to highlight community contributions and verified distribution stats.",
    ],
    contributionsId: [
      "Mengembangkan antarmuka pengguna yang responsif menggunakan React, Next.js, dan Tailwind CSS berdasarkan sistem desain donasi pendidikan berbasis ekonomi sirkular.",
      "Mengimplementasikan alur pengguna utama untuk berdonasi barang pendidikan, menelusuri sumber belajar yang tersedia, dan mengajukan kebutuhan penerima.",
      "Membangun penghitung dampak interaktif serta tata letak komponen yang rapi untuk menampilkan kontribusi komunitas dan statistik penyaluran.",
    ],
  },
  "spotify-social-redesign": {
    ownership: "Individual project",
    ownershipId: "Proyek Individu",
    label: "Individual",
    team: "Solo project",
    role: "UI/UX Designer & Prototyper",
    roleId: "Desainer UI/UX & Prototyper",
    contributions: [
      "Conducted Human-Centered Design (HCD) analysis to identify friction when sharing songs across external apps.",
      "Designed mobile interfaces for Home, Search, Library, Genre Communities, and in-app personal song sharing chat.",
      "Built an interactive high-fidelity prototype in Figma.",
    ],
    contributionsId: [
      "Melakukan analisis Human-Centered Design (HCD) untuk mengidentifikasi hambatan saat berbagi lagu melalui aplikasi eksternal.",
      "Merancang antarmuka mobile untuk Home, Search, Library, Komunitas Genre, dan fitur chat personal berbagi lagu di dalam aplikasi.",
      "Membangun prototipe interaktif high-fidelity di Figma.",
    ],
  },
}

export const PROJECTS: Project[] = [
  {
    id: "kasbonku",
    title: "KasbonKu - Smart Warung Credit & Cash Flow App",
    seoTitle: "KasbonKu - Smart Warung Credit & Cash Flow App | Ahmad Fuady",
    category: "Web Application",
    categoryId: "Aplikasi Web",
    tagline:
      "A modular web application for small businesses (warung) to record customer credit tabs (kasbon), monitor credit limits, and send polite WhatsApp payment reminders.",
    taglineId:
      "Aplikasi web modular untuk warung dan UMKM dalam mencatat piutang pelanggan (kasbon), memantau batas pinjaman, dan mengirim pengingat pembayaran ramah via WhatsApp.",
    seoDescription:
      "KasbonKu is a modular React and TypeScript web app for tracking customer credit tabs, cash flow, and WhatsApp payment reminders.",
    year: "2026",
    image: "/projects/kasbonku.png",
    period: { start: "2026" },
    link: "https://sistem-kasbon.vercel.app/",
    links: {
      live: "https://sistem-kasbon.vercel.app/",
      repo: "https://github.com/ahmdfuady/sistem-kasbon",
    },
    skills: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Modular Architecture",
      "Vercel",
    ],
    coverSkills: ["React", "TypeScript", "Vercel"],
    features: [
      "Quick customer credit (kasbon) logging with itemized purchases, due dates, and real-time payment statuses (Lunas, Jatuh Tempo, Sudah Diingatkan).",
      "Dashboard overview tracking total unpaid credit, active debtors needing follow-up, and customer credit limits.",
      "One-click polite WhatsApp payment reminder generator to reduce awkwardness when collecting payments.",
      "Interactive usage simulation, feature breakdown, and modular frontend codebase deployed on Vercel.",
    ],
    featuresId: [
      "Pencatatan kasbon pelanggan cepat lengkap dengan rincian barang, jatuh tempo, dan status pembayaran real-time (Lunas, Jatuh Tempo, Sudah Diingatkan).",
      "Ringkasan dashboard untuk memantau total kasbon belum lunas, daftar pelanggan perlu ditagih, dan batas pinjaman.",
      "Pembuat pengingat pembayaran ramah via WhatsApp sekali klik untuk mengurangi rasa canggung saat menagih.",
      "Simulasi penggunaan interaktif, rincian fitur warung, serta arsitektur kode frontend modular yang di-deploy di Vercel.",
    ],
    impact: [
      "Replaces fragile paper notebooks with structured, searchable digital credit records.",
      "Protects warung working capital by highlighting overdue tabs and streamlining WhatsApp follow-ups.",
    ],
    impactId: [
      "Menggantikan buku tulis kusam yang rentan hilang atau rusak dengan catatan piutang digital yang rapi.",
      "Menjaga perputaran modal warung dengan menyoroti tagihan jatuh tempo dan mempermudah pengingat via WhatsApp.",
    ],
    collaboration: COLLABORATION.kasbonku,
  },
  {
    id: "mechanic-pro-erp",
    title: "Mechanic Pro - Automotive Operations ERP Prototype",
    seoTitle: "Mechanic Pro - Odoo ERP Prototype | Ahmad Fuady",
    category: "ERP / Business Systems",
    categoryId: "ERP / Sistem Bisnis",
    tagline:
      "An end-to-end Odoo ERP prototype configured with technical workflows for used car inspections, vehicle sourcing (TCM), and customer delivery operations.",
    taglineId:
      "Prototipe Odoo ERP end-to-end yang dikonfigurasi dengan alur kerja teknis untuk inspeksi mobil bekas, pencarian unit (TCM), dan operasional pengiriman kendaraan ke pelanggan.",
    seoDescription:
      "Configured a multi-workflow Odoo ERP system covering used car inspection, sourcing, and delivery operations.",
    year: "2025",
    image: "/projects/mechanic-pro.png",
    period: { start: "2025" },
    link: "",
    links: {
      live: "",
      repo: "",
    },
    skills: [
      "Odoo ERP",
      "Odoo Studio",
      "Project Management",
      "Field Service",
      "Quality Control",
      "Workflow Automation",
    ],
    coverSkills: ["Odoo ERP", "Odoo Studio", "Workflow Automation"],
    features: [
      "Used Car Inspection workflow with custom fields, quality checkpoints, and technician task assignments.",
      "Car Hunting (TCM) pipeline to structure vehicle sourcing, evaluation stages, and approval tracking.",
      "Vehicle Delivery workflow connecting scheduling, timesheets, and customer handover verification.",
      "Custom views, selection fields, and stage rules built in Odoo Studio for tailored operational tracking.",
    ],
    featuresId: [
      "Alur kerja Inspeksi Mobil Bekas dengan custom field, titik pemeriksaan kualitas, dan penugasan tugas teknisi.",
      "Pipeline Car Hunting (TCM) untuk menyusun pencarian unit, tahap evaluasi, dan pelacakan persetujuan.",
      "Alur Pengiriman Kendaraan yang menghubungkan penjadwalan, timesheet, dan verifikasi serah terima pelanggan.",
      "Tampilan kustom, field pilihan, dan aturan tahapan yang dibangun di Odoo Studio untuk pelacakan operasional yang terstruktur.",
    ],
    impact: [
      "Unifies inspection, sourcing, and delivery teams inside a single traceable ERP workflow.",
      "Reduces manual handoff gaps through standardized stages, custom form fields, and task tracking.",
    ],
    impactId: [
      "Menyatukan tim inspeksi, pengadaan, dan pengiriman dalam satu alur ERP yang dapat dilacak.",
      "Mengurangi celah serah terima manual melalui tahapan terstandar, custom field form, dan pelacakan tugas.",
    ],
    collaboration: COLLABORATION["mechanic-pro-erp"],
  },
  {
    id: "sehatri",
    title: "SEHATRI - Digital Healthcare & Clinic Queue App",
    seoTitle: "SEHATRI - Healthcare Mobile UI/UX Design | Ahmad Fuady",
    category: "UI/UX Design",
    categoryId: "Desain UI/UX",
    tagline:
      "A mobile healthcare service application designed to simplify clinic queue registration, doctor consultations, medical record access, and nearby hospital search using NIK integration.",
    taglineId:
      "Aplikasi layanan kesehatan mobile yang dirancang untuk mempermudah pendaftaran antrean faskes, konsultasi dokter, akses rekam medis, dan pencarian rumah sakit terdekat berbasis integrasi NIK.",
    seoDescription:
      "Designed the SEHATRI mobile healthcare experience in Figma featuring NIK login, clinic queue booking, doctor schedules, and digital medical records.",
    year: "2026",
    image: "/projects/sehatri.jpg",
    period: { start: "2026" },
    link: "https://www.figma.com/proto/J8CsaeUgFneCospxDEklfa/UTS-GRAPHIC?node-id=1-2&starting-point-node-id=1%3A2&t=BvMEIZvOtJlabWFp-1",
    links: {
      live: "https://www.figma.com/proto/J8CsaeUgFneCospxDEklfa/UTS-GRAPHIC?node-id=1-2&starting-point-node-id=1%3A2&t=BvMEIZvOtJlabWFp-1",
      repo: "",
    },
    skills: [
      "Figma",
      "UI/UX Design",
      "Mobile App Design",
      "Wireframing",
      "Interactive Prototyping",
    ],
    coverSkills: ["Figma", "UI/UX Design", "Prototyping"],
    features: [
      "Streamlined onboarding and authentication supporting both National Identity Number (NIK) and email credentials.",
      "Online healthcare facility queue registration to minimize physical waiting room congestion.",
      "Doctor consultation scheduling, digital medical history tracking, and location-based nearby hospital search.",
      "Interactive high-fidelity mobile prototype built in Figma.",
    ],
    featuresId: [
      "Proses masuk dan pendaftaran praktis yang mendukung kredensial Nomor Induk Kependudukan (NIK) maupun email.",
      "Pendaftaran antrean fasilitas kesehatan secara daring untuk mengurangi penumpukan antrean fisik di ruang tunggu.",
      "Penjadwalan konsultasi dokter, pemantauan riwayat rekam medis digital, serta pencarian rumah sakit terdekat berbasis lokasi.",
      "Prototipe mobile interaktif high-fidelity yang dibangun di Figma.",
    ],
    impact: [
      "Simplifies patient access to public and private healthcare services through unified NIK-based verification.",
      "Reduces administrative friction from registration and queuing to consultation follow-ups.",
    ],
    impactId: [
      "Mempermudah akses pasien terhadap layanan kesehatan melalui verifikasi terpadu berbasis NIK.",
      "Mengurangi hambatan administratif mulai dari pendaftaran, pengambilan nomor antrean, hingga tindak lanjut konsultasi.",
    ],
    collaboration: COLLABORATION.sehatri,
  },
  {
    id: "EduCycle",
    title: "EduCycle - Circular Economy Educational Donation Platform",
    seoTitle: "EduCycle - Educational Donation Platform | Ahmad Fuady",
    category: "Web Application",
    categoryId: "Aplikasi Web",
    tagline:
      "A circular-economy educational donation platform connecting donors of pre-loved learning materials with students and schools in need.",
    taglineId:
      "Platform donasi barang pendidikan berbasis circular economy yang menghubungkan niat baik masyarakat dengan kebutuhan spesifik para penerima.",
    seoDescription:
      "EduCycle is a React, Next.js, and Tailwind CSS web platform for donating and distributing pre-loved educational goods.",
    year: "2025",
    image: "/projects/educycle.png",
    period: { start: "2025" },
    link: "https://www.figma.com/proto/eTNpvKYNL2hOTvNIzhgX2F/Prototype?node-id=163-32861&starting-point-node-id=163%3A32861&t=E4DOim391SUp5E9Y-1",
    links: {
      live: "https://www.figma.com/proto/eTNpvKYNL2hOTvNIzhgX2F/Prototype?node-id=163-32861&starting-point-node-id=163%3A32861&t=E4DOim391SUp5E9Y-1",
      repo: "",
    },
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Responsive Design",
      "Figma",
    ],
    coverSkills: ["React", "Next.js", "Tailwind CSS"],
    features: [
      "Dual-sided donation flow allowing contributors to list pre-loved books and school supplies while recipients submit verified learning needs.",
      "Live community impact metrics showcasing active users, distributed educational items, and partner schools.",
      "Clean, accessible green-accented UI built with Next.js and Tailwind CSS for fast browsing across desktop and mobile devices.",
      "Interactive prototype and end-to-end user journey covering item discovery, donation submission, and fulfillment tracking.",
    ],
    featuresId: [
      "Alur donasi dua arah yang memungkinkan donatur menyalurkan buku dan perlengkapan belajar layak pakai sementara penerima mengajukan kebutuhan spesifik.",
      "Metrik dampak komunitas yang menampilkan jumlah pengguna aktif, barang pendidikan tersalurkan, dan sekolah penerima manfaat.",
      "Antarmuka bersih dan aksesibel bernuansa hijau yang dibangun dengan Next.js dan Tailwind CSS agar ringan diakses di desktop maupun mobile.",
      "Prototipe interaktif dan alur pengguna menyeluruh mulai dari pencarian barang, pengajuan donasi, hingga pelacakan penyaluran.",
    ],
    impact: [
      "Extends the lifecycle of reusable educational materials through a structured circular-economy workflow.",
      "Matches donations directly to verified student and school needs, reducing wasted or mismatched aid.",
    ],
    impactId: [
      "Memperpanjang siklus guna perlengkapan belajar layak pakai melalui alur ekonomi sirkular yang terstruktur.",
      "Menghubungkan donasi langsung dengan kebutuhan spesifik pelajar dan sekolah sehingga penyaluran lebih tepat sasaran.",
    ],
    collaboration: COLLABORATION.educycle,
  },
  {
    id: "spotify-social-redesign",
    title: "Spotify Redesign - Personal Song Sharing & Community",
    seoTitle: "Spotify UI/UX Redesign - Social Song Sharing | Ahmad Fuady",
    category: "UI/UX Design",
    categoryId: "Desain UI/UX",
    tagline:
      "A Human-Centered Design (HCD) mobile redesign of Spotify that introduces an in-app personal chat and genre-based community experience for seamless music sharing.",
    taglineId:
      "Redesain antarmuka mobile Spotify berbasis Human-Centered Design (HCD) yang menambahkan fitur chat personal dan komunitas berbasis genre untuk berbagi lagu secara langsung.",
    seoDescription:
      "Redesigned the Spotify mobile experience in Figma with in-app personal song sharing chat and genre communities.",
    year: "2024",
    image: "/projects/spotify-redesign.jpg",
    period: { start: "2024" },
    link: "https://www.figma.com/proto/xabKAWE09doRYDKL7tsBam/project-HCD?node-id=3-3&p=f&t=GyKelNENkxFEcLGB-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=16%3A2",
    links: {
      live: "https://www.figma.com/proto/xabKAWE09doRYDKL7tsBam/project-HCD?node-id=3-3&p=f&t=GyKelNENkxFEcLGB-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=16%3A2",
      repo: "",
    },
    skills: [
      "Figma",
      "UI/UX Design",
      "Human-Centered Design",
      "Wireframing",
      "Interactive Prototyping",
    ],
    coverSkills: ["Figma", "UI/UX Design", "Prototyping"],
    features: [
      "In-app personal chat enabling users to send, preview, and discuss tracks directly without leaving Spotify.",
      "Genre-based Community hub (Rock, Pop, Hip-Hop, R&B, Jazz, EDM, K-Pop) for discovering shared recommendations.",
      "Streamlined Home, Search, and Your Library navigation with quick category filters (All, Music, Podcasts).",
      "Interactive high-fidelity Figma prototype covering onboarding, browsing, community threads, and direct song sharing.",
    ],
    featuresId: [
      "Fitur chat personal di dalam aplikasi yang memudahkan pengguna mengirim, memutar pratinjau, dan mendiskusikan lagu tanpa keluar dari Spotify.",
      "Hub Komunitas berbasis genre (Rock, Pop, Hip-Hop, R&B, Jazz, EDM, K-Pop) untuk menemukan rekomendasi lagu bersama.",
      "Navigasi Home, Search, dan Your Library yang dirapikan dengan filter kategori cepat (All, Music, Podcasts).",
      "Prototipe interaktif high-fidelity di Figma yang mencakup alur onboarding, eksplorasi, komunitas, dan berbagi lagu langsung.",
    ],
    impact: [
      "Eliminates the friction of copying links to external messaging apps just to share a song with friends.",
      "Increases music discovery through social interactions and genre-focused communities.",
    ],
    impactId: [
      "Menghilangkan hambatan menyalin tautan ke aplikasi chat eksternal hanya untuk berbagi lagu dengan teman.",
      "Meningkatkan eksplorasi musik melalui interaksi sosial dan komunitas berdasarkan genre favorit.",
    ],
    collaboration: COLLABORATION["spotify-social-redesign"],
  },
]

export const PROJECTS_BY_ID = PROJECTS.reduce<Record<string, Project>>(
  (accumulator, project) => {
    accumulator[project.id] = project
    return accumulator
  },
  {}
)