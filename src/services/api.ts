import axios, { AxiosAdapter, AxiosRequestConfig, AxiosResponse } from 'axios';
import { Biodata, Education, Activity } from '../types';

// Data Mock Dummy
const dummyBiodata: Biodata = {
  fullName: "Muhammad Ridwan Jaelani",
  birthPlace: "Tangerang",
  birthDate: "18 September 2003",
  gender: "Laki-laki",
  address: "Perum Mustika B6a No27, Pasir Nangka, Tigaraksa, Tangerang",
  email: "jaelanir261@gmail.com",
  phoneNumber: "0858-7561-4564",
  certificates: [
    "Juara 1 Kontes Robot Nusantara (Asia)",
    "IYRF Indonesia",
    "Panitia Volunteer",
    "Literasi Cyber Security",
    "The Future of Web Programming",
    "Belajar Dasar Pemrograman Web",
    "Belajar Dasar AI",
    "Belajar Dasar Data Science",
    "Belajar Dasar Manajemen Proyek",
    "Belajar Dasar Structured Query Language (SQL)",
    "ML in Google Cloud I: Training dan Deployment Model Machine Learning",
    "Google Ads for Beginners",
    "Introduction to Generative AI Google Cloud",
    "Webinar Bijak di Era Digital for Gen Z",
    "Webinar Data Science",
    "Website with WordPress",
    "Data Science Fundamentals",
    "Free Trial Excel – Penggunaan Rumus dan Fungsi",
    "Fundamental SQL Using SELECT Statement",
    "Guide to Learn Python with AI",
    "Guide to Learn R with AI",
    "Guide to Learn SQL with AI",
    "Introduction to Data Science with Python",
    "Introduction to Data Science with R",
    "Introduction to the Sorting Algorithms",
    "Learn Advanced C++ Course Online",
    "Python Fundamental for Data Science",
    "Quiz Basic Excel",
    "R Fundamental for Data Science",
    "Pergerakan Mahasiswa Islam Indonesia (PMII)",
    "Latihan Dasar Kepemimpinan Mahasiswa (LDKM)",
    "Pencak Silat",
    "Gerakan Pramuka",
    "Panitia Kuliah Ramadhan",
    "Latihan Dasar Kepemimpinan (LDK) OSIS",
    "Pengamat KPU",
    "Himpunan Mahasiswa Komputer (Himakom)",
    "Pergerakan Mahasiswa Isalam Indonesia (PMII)",
    "Remaja Masjid Al_Amjad"
  ],
  skills: [
    "Mobile Programming",
    "Kotlin",
    "JavaScript",
    "PHP",
    "Laravel",
    "JSON",
    "SQL",
    "Python",
    "Databases",
    "Data Science",
    "Search Engine Optimization (SEO)",
    "Desain Grafis",
    "Image Editing",
    "Microsoft Excel",
    "Microsoft Word",
    "Microsoft PowerPoint",
    "Electrical Wiring",
    "Mechanical Engineering"
  ],
  aspiration: "Menjadi Software Engineer Profesional / IT Educator",
  religion: "Islam",
  nationality: "Indonesia",
  maritalStatus: "Belum Menikah",
  instagram: "rdwn_jyyy"
};

const dummyPendidikan: Education[] = [
  {
    id: "1",
    schoolName: "TK 01 Bangsri",
    startYear: "2010",
    endYear: "2011",
    description: "Pendidikan anak usia dini, bersosialisasi dan belajar membaca dasar."
  },
  {
    id: "2",
    schoolName: "SD N 02 Bangsri",
    startYear: "2011",
    endYear: "2017",
    description: "Pendidikan dasar 6 tahun, aktif mengikuti Pramuka dan belajar dasar informatika."
  },
  {
    id: "3",
    schoolName: "SMP N 2 KARANGPANDAN",
    startYear: "2017",
    endYear: "2019",
    description: "Pendidikan tingkat menengah pertama, berprestasi di bidang non-akademik."
  },
  {
    id: "4",
    schoolName: "SMK PENDA 2 KARANGANYAR",
    startYear: "2019",
    endYear: "2022",
    major: "TEKNIK KENDARAAN RINGAN OTOMOTIF INDUSTRI",
    description: "Mempelajari kelistrikan otomotif, teknik kendaraan ringan, manajemen industri, dan trouble-shooting mesin kendaraan."
  },
  {
    id: "5",
    schoolName: "UNIVERSITAS YATSI MADANI",
    startYear: "2023",
    endYear: "2027",
    major: "ILMU KOMPUTER",
    description: "Pendidikan tinggi jenjang S1 Ilmu Komputer. Aktif mempelajari software engineering, pemrograman mobile/web, dan berkontribusi sebagai asisten IT."
  }
];

const dummyAktivitas: Activity[] = [
  {
    id: "1",
    activityName: "Kaprodi & Guru Produktif TKJ",
    category: "Kerja",
    time: "Setiap Hari, 07:00 - 13:00 WIB",
    location: "SMK Karya Pembangunan, Pasir Barat, Kec. Jambe, Kabupaten Tangerang, Banten",
    description: "Menjabat sebagai Kepala Program Studi Keahlian Teknik Komputer dan Jaringan (TKJ) sekaligus mengajar mata pelajaran produktif TKJ serta membimbing praktik siswa kelas X, XI, dan XII.",
    coordinates: { latitude: -6.286241, longitude: 106.467468 }
  },
  {
    id: "2",
    activityName: "Guru Informatika",
    category: "Kerja",
    time: "Rabu, 14:00 - 16:00 WIB",
    location: "JL. SEGLOG - CISEREH KM 1 KP. KALUWUNG RT 14/04, Cisereh, Kec. Tiga Raksa, Kab. Tangerang, Banten.",
    description: "Mengajar mata pelajaran Informatika, dasar-dasar algoritma pemrograman komputer, dan pengenalan hardware/software untuk siswa kelas X.",
    coordinates: { latitude: -6.273000, longitude: 106.464000 }
  },
  {
    id: "3",
    activityName: "Pengelola Bursa Kerja Khusus (BKK)",
    category: "Kerja",
    time: "Rabu, Jumat, Minggu (Fleksibel)",
    location: "SMK Karya Pembangunan, Pasir Barat, Kec. Jambe, Kabupaten Tangerang, Banten",
    description: "Mengelola administrasi BKK sekolah untuk menyalurkan alumni ke dunia industri, menjalin kerjasama dengan mitra perusahaan, serta mengorganisir bursa kerja.",
    coordinates: { latitude: -6.286241, longitude: 106.467468 }
  },
  {
    id: "4",
    activityName: "Jadwal Kuliah: Senin",
    category: "Kuliah",
    time: "Senin, 18:20 - 21:40 WIB",
    location: "Universitas Yatsi Madani (R. 311/312)",
    description: "Jadwal perkuliahan hari Senin:\n\n1. Pemrograman Mobile (18:20 - 20:00, Ruang 312) - Pengajar: MUHAMAD FADHLY\n\n2. Metodologi Penelitian (20:00 - 21:40, Ruang 311) - Pengajar: 1. IRFAN MAULANA S.Pd., M.M, 2. MUHAMAD FADHLY",
    coordinates: { latitude: -6.188500, longitude: 106.621200 }
  },
  {
    id: "5",
    activityName: "Jadwal Kuliah: Selasa",
    category: "Kuliah",
    time: "Selasa, 18:20 - 20:00 WIB",
    location: "Universitas Yatsi Madani (R. 312)",
    description: "Jadwal perkuliahan hari Selasa:\n\n1. Data Mining (18:20 - 20:00, Ruang 312) - Pengajar: ILAMSYAH M.Kom",
    coordinates: { latitude: -6.188500, longitude: 106.621200 }
  },
  {
    id: "6",
    activityName: "Jadwal Kuliah: Rabu",
    category: "Kuliah",
    time: "Rabu, 18:20 - 21:40 WIB",
    location: "Universitas Yatsi Madani (R. 312)",
    description: "Jadwal perkuliahan hari Rabu:\n\n1. Kriptografi (18:20 - 20:00, Ruang 312) - Pengajar: MUHAMAD FADHLY\n\n2. Kecerdasan Buatan / AI (20:00 - 21:40, Ruang 312) - Pengajar: DEWI YULIANA S.Kom., M.TI.",
    coordinates: { latitude: -6.188500, longitude: 106.621200 }
  },
  {
    id: "7",
    activityName: "Jadwal Kuliah: Kamis",
    category: "Kuliah",
    time: "Kamis, 18:20 - 21:40 WIB",
    location: "Universitas Yatsi Madani (R. 309/312)",
    description: "Jadwal perkuliahan hari Kamis:\n\n1. E-Business Teknologi (18:20 - 20:00, Ruang 309) - Pengajar: SUTAJAYA S.Kom.MTI\n\n2. Teknik Simulasi dan Pemodelan (20:00 - 21:40, Ruang 312) - Pengajar: FADHLI LUTHFIANSYAH S.Tr., M.T.I.",
    coordinates: { latitude: -6.188500, longitude: 106.621200 }
  },
  {
    id: "8",
    activityName: "Jadwal Kuliah: Jumat",
    category: "Kuliah",
    time: "Jumat, 18:20 - 20:00 WIB",
    location: "Universitas Yatsi Madani (R. 312)",
    description: "Jadwal perkuliahan hari Jumat:\n\n1. Kuliah Kerja Nyata / KKN (18:20 - 20:00, Ruang 312) - Pengajar: MUHAMMAD ARBA ADNANDI S.Kom., M.T.I",
    coordinates: { latitude: -6.188500, longitude: 106.621200 }
  }
];

// Custom Axios Adapter
const mockAdapter = (config: AxiosRequestConfig): Promise<AxiosResponse> => {
  return new Promise((resolve, reject) => {
    // Simulasi delay jaringan (600ms)
    setTimeout(() => {
      const url = config.url || '';
      
      if (url.endsWith('/api/biodata')) {
        resolve({
          data: dummyBiodata,
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        } as AxiosResponse);
      } else if (url.endsWith('/api/pendidikan')) {
        resolve({
          data: dummyPendidikan,
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        } as AxiosResponse);
      } else if (url.endsWith('/api/aktivitas')) {
        resolve({
          data: dummyAktivitas,
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        } as AxiosResponse);
      } else {
        reject({
          message: 'API Endpoint Not Found',
          status: 404,
          config,
        });
      }
    }, 600);
  });
};

// Buat instance Axios dengan Mock Adapter
const api = axios.create({
  baseURL: 'https://my-portfolio-api.local',
  adapter: mockAdapter as AxiosAdapter,
});

export default api;
