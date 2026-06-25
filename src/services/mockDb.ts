import { generateQRToken } from '../services/token';
import { calculateDistance } from '../utils/geo';

export type UserRole = 'super_admin' | 'school_admin' | 'guru' | 'siswa';
export type SubscriptionTier = 'free' | 'pro' | 'enterprise';

export interface MockUser {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  schoolId: string;
  schoolName: string;
  subscriptionTier: SubscriptionTier;
  photoUrl?: string;
  points?: number; // For gamification
}

export interface MockSession {
  id: string;
  className: string;
  subject: string;
  jamPelajaran: string;
  token: string;
  createdBy: string;
  createdAt: Date;
  expiredAt: Date;
  isActive: boolean;
  latitude: number;
  longitude: number;
  radius: number; // in meters
}

export interface MockAttendance {
  id: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  checkedInAt: Date;
  status: 'Hadir' | 'Terlambat' | 'Absen';
  distance: number; // calculated distance in meters
  deviceVerified: boolean;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  timestamp: Date;
}

// --- LMS STRUCTS ---
export interface MockAssignment {
  id: string;
  className: string;
  subject: string;
  title: string;
  description: string;
  deadline: Date;
  createdBy: string;
  createdAt: Date;
}

export interface MockMaterial {
  id: string;
  className: string;
  subject: string;
  title: string;
  description: string;
  linkUrl?: string;
  createdBy: string;
  createdAt: Date;
}

export interface MockSubmission {
  id: string;
  assignmentId: string;
  assignmentTitle: string;
  studentId: string;
  studentName: string;
  answer: string;
  grade?: number;
  feedback?: string;
  status: 'submitted' | 'graded';
  submittedAt: Date;
}

export interface MockAnnouncement {
  id: string;
  title: string;
  content: string;
  senderName: string;
  senderRole: string;
  imageUrl?: string; // New field for Visual Announcements
  createdAt: Date;
}

// In-Memory Database
let currentUser: MockUser | null = null;
let sessions: MockSession[] = [];
let attendance: MockAttendance[] = [];
let activityLogs: ActivityLog[] = [];

// LMS In-Memory Data
let assignments: MockAssignment[] = [];
let materials: MockMaterial[] = [];
let submissions: MockSubmission[] = [];
let announcements: MockAnnouncement[] = [];

// --- GLOBAL SAAS DATA (MUTABLE FOR SUPER ADMIN) ---
let MOCK_SCHOOLS = [
  { id: 'sch_1', name: 'SMA Negeri 1 Jakarta', tier: 'enterprise' as SubscriptionTier },
  { id: 'sch_2', name: 'SMA Budi Luhur', tier: 'pro' as SubscriptionTier },
  { id: 'sch_3', name: 'SMA Harapan Bangsa', tier: 'free' as SubscriptionTier },
];

let globalSubjects = ['Pemrograman Mobile', 'Pemrograman Web', 'Basis Data', 'Pendidikan Pancasila', 'Fisika', 'Matematika', 'Biologi', 'Kimia'];
let globalSchedules = ['07:00 - 08:30', '08:30 - 10:00', '10:15 - 12:00', '13:00 - 15:00'];

const LEADERBOARD_STUDENTS = [
  { name: 'Ahmad Dani', email: 'ahmad@sekolah.sch.id', role: 'siswa' as UserRole, schoolId: 'sch_1', schoolName: 'SMA Negeri 1 Jakarta', points: 950 },
  { name: 'Dewi Lestari', email: 'dewi@sekolah.sch.id', role: 'siswa' as UserRole, schoolId: 'sch_1', schoolName: 'SMA Negeri 1 Jakarta', points: 880 },
  { name: 'Citra Kirana', email: 'citra@sekolah.sch.id', role: 'siswa' as UserRole, schoolId: 'sch_1', schoolName: 'SMA Negeri 1 Jakarta', points: 820 },
  { name: 'Budi Santoso', email: 'budi@sekolah.sch.id', role: 'siswa' as UserRole, schoolId: 'sch_1', schoolName: 'SMA Negeri 1 Jakarta', points: 790 },
  { name: 'Fajar Utama', email: 'fajar@sekolah.sch.id', role: 'siswa' as UserRole, schoolId: 'sch_1', schoolName: 'SMA Negeri 1 Jakarta', points: 750 },
];

// Seed initial LMS data
const seedLmsData = () => {
  assignments = [
    {
      id: 'asg_1',
      className: 'XII-MIPA-1',
      subject: 'Matematika',
      title: 'Tugas Aljabar Linear',
      description: 'Kerjakan latihan soal di buku paket halaman 45 nomor 1 sampai 5. Tuliskan langkah pengerjaannya secara rapi di buku tulis, lalu foto dan lampirkan di sini.',
      deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 hari dari sekarang
      createdBy: 'usr_guru',
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
    },
    {
      id: 'asg_2',
      className: 'XII-MIPA-1',
      subject: 'Fisika',
      title: 'Rangkuman Hukum Newton',
      description: 'Buatlah rangkuman esai singkat mengenai penerapan praktis Hukum Newton 1, 2, dan 3 dalam kehidupan sehari-hari (minimal 300 kata).',
      deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 hari dari sekarang
      createdBy: 'usr_guru',
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000)
    }
  ];

  materials = [
    {
      id: 'mat_1',
      className: 'XII-MIPA-1',
      subject: 'Kimia',
      title: 'E-Book Struktur Atom & Tabel Periodik',
      description: 'Materi lengkap tentang struktur perkembangan atom dari teori Dalton hingga Mekanika Kuantum beserta pengenalan tabel periodik unsur.',
      linkUrl: 'https://drive.google.com/drive/folders/mock_kimia_file',
      createdBy: 'usr_guru',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    },
    {
      id: 'mat_2',
      className: 'XII-MIPA-1',
      subject: 'Biologi',
      title: 'Video Pembelajaran: Sistem Pencernaan',
      description: 'Tonton video animasi YouTube berdurasi 15 menit ini untuk memahami proses pemecahan nutrisi oleh enzim pencernaan di tubuh manusia.',
      linkUrl: 'https://youtube.com/watch?v=mock_biologi_digestive',
      createdBy: 'usr_guru',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    }
  ];

  submissions = [
    {
      id: 'sub_1',
      assignmentId: 'asg_1',
      assignmentTitle: 'Tugas Aljabar Linear',
      studentId: 'student_1', // Dewi Lestari
      studentName: 'Dewi Lestari',
      answer: 'Saya sudah menyelesaikan latihan halaman 45 di buku tulis. Jawaban no 1: x=3, y=5. No 2: matriks determinan = 12. Pengerjaan lengkap saya lampirkan di link berikut: drive.google.com/file/dewi_aljabar.pdf',
      grade: 92,
      feedback: 'Kerja bagus Dewi! Langkah perhitungan sangat sistematis dan rapi. Pertahankan prestasimu.',
      status: 'graded',
      submittedAt: new Date(Date.now() - 6 * 60 * 60 * 1000)
    },
    {
      id: 'sub_2',
      assignmentId: 'asg_2',
      assignmentTitle: 'Rangkuman Hukum Newton',
      studentId: 'student_2', // Citra Kirana
      studentName: 'Citra Kirana',
      answer: 'Hukum Newton I (Inersia): contohnya saat mobil direm mendadak tubuh kita terdorong ke depan. Hukum II (F = m.a): mendorong lemari berat membutuhkan gaya lebih besar. Hukum III (Aksi-Reaksi): saat mendayung perahu, air didorong ke belakang sehingga perahu melaju ke depan.',
      status: 'submitted',
      submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
    }
  ];

  announcements = [
    {
      id: 'ann_1',
      title: 'Jadwal Penilaian Akhir Semester (PAS)',
      content: 'Diumumkan kepada seluruh guru dan siswa kelas XII, Ujian PAS Ganjil akan diselenggarakan serentak secara digital pada tanggal 12 Juni 2026. Harap menyelesaikan seluruh tagihan tugas absensi dan LMS sebelum tanggal tersebut.',
      senderName: 'Ibu Rahayu, M.Pd (Admin)',
      senderRole: 'school_admin',
      imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop',
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
    },
    {
      id: 'ann_2',
      title: 'Praktek Seni Rupa Hari Kamis',
      content: 'Untuk seluruh siswa kelas XII-MIPA-1, jangan lupa membawa buku gambar A3, pensil warna, dan penggaris pada hari Kamis besok untuk keperluan pengambilan nilai praktek menggambar sketsa 3 dimensi.',
      senderName: 'Pak Ridwan, S.Pd (Guru)',
      senderRole: 'guru',
      imageUrl: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=600&auto=format&fit=crop',
      createdAt: new Date(Date.now() - 18 * 60 * 60 * 1000)
    }
  ];
};

seedLmsData();

// Listeners
type AuthListener = (user: MockUser | null) => void;
type SessionListener = (sessions: MockSession[]) => void;
type SingleSessionListener = (session: MockSession | null) => void;
type AttendanceListener = (attendance: MockAttendance[]) => void;
type LogListener = (logs: ActivityLog[]) => void;

// LMS Listeners
type AssignmentListener = (assignments: MockAssignment[]) => void;
type MaterialListener = (materials: MockMaterial[]) => void;
type SubmissionListener = (submissions: MockSubmission[]) => void;
type AnnouncementListener = (announcements: MockAnnouncement[]) => void;

// Super Admin / SaaS Listeners
type SubjectListener = (subjects: string[]) => void;
type ScheduleListener = (schedules: string[]) => void;
type SchoolListener = (schools: any[]) => void;

const authListeners = new Set<AuthListener>();
const sessionsListeners = new Set<SessionListener>();
const singleSessionListeners = new Map<string, Set<SingleSessionListener>>();
const attendanceListeners = new Map<string, Set<AttendanceListener>>();
type GlobalAttendanceListener = (attendance: MockAttendance[]) => void;
const globalAttendanceListeners = new Set<GlobalAttendanceListener>();
const logListeners = new Set<LogListener>();

// LMS Listeners Set
const assignmentsListeners = new Set<AssignmentListener>();
const materialsListeners = new Set<MaterialListener>();
const submissionsListeners = new Set<SubmissionListener>();
const announcementsListeners = new Set<AnnouncementListener>();

// SaaS Global Listeners Set
const subjectListeners = new Set<SubjectListener>();
const scheduleListeners = new Set<ScheduleListener>();
const schoolListeners = new Set<SchoolListener>();

// Helpers to notify changes
const notifyAuth = () => authListeners.forEach(l => l(currentUser));
const notifySessions = () => sessionsListeners.forEach(l => l([...sessions]));
const notifySingleSession = (sid: string) => {
  const list = singleSessionListeners.get(sid);
  if (list) {
    const sess = sessions.find(s => s.id === sid) || null;
    list.forEach(l => l(sess ? { ...sess } : null));
  }
};
const notifyAttendance = (sid: string) => {
  const list = attendanceListeners.get(sid);
  if (list) {
    const atts = attendance.filter(a => a.sessionId === sid);
    list.forEach(l => l([...atts]));
  }
};
const notifyGlobalAttendance = () => {
  globalAttendanceListeners.forEach(l => l([...attendance]));
};
const notifyLogs = () => logListeners.forEach(l => l([...activityLogs]));

// LMS Notifiers
const notifyAssignments = () => assignmentsListeners.forEach(l => l([...assignments]));
const notifyMaterials = () => materialsListeners.forEach(l => l([...materials]));
const notifySubmissions = () => submissionsListeners.forEach(l => l([...submissions]));
const notifyAnnouncements = () => announcementsListeners.forEach(l => l([...announcements]));

// SaaS Global Notifiers
const notifySubjects = () => subjectListeners.forEach(l => l([...globalSubjects]));
const notifySchedules = () => scheduleListeners.forEach(l => l([...globalSchedules]));
const notifySchools = () => schoolListeners.forEach(l => l([...MOCK_SCHOOLS]));

// Helper to push Audit Logs
const addAuditLog = (user: string, action: string) => {
  activityLogs.unshift({
    id: 'log_' + Math.random().toString(36).substr(2, 9),
    user,
    action,
    timestamp: new Date()
  });
  notifyLogs();
};

const studentSimulationIntervals = new Map<string, NodeJS.Timeout>();

export const mockDb = {
  // Database Accessors
  get sessions() { return sessions; },
  get attendance() { return attendance; },
  get leaderboard() { return LEADERBOARD_STUDENTS; },

  // LMS Accessors
  get assignments() { return assignments; },
  get materials() { return materials; },
  get submissions() { return submissions; },
  get announcements() { return announcements; },

  // SaaS Accessors
  get schools() { return MOCK_SCHOOLS; },
  get subjects() { return globalSubjects; },
  get schedules() { return globalSchedules; },

  // Authentication API
  get currentUser() { return currentUser; },

  onAuthStateChanged: (listener: AuthListener) => {
    authListeners.add(listener);
    listener(currentUser);
    return () => { authListeners.delete(listener); };
  },

  login: async (email: string, password: string): Promise<MockUser> => {
    await new Promise(resolve => setTimeout(resolve, 800)); // Delay
    const cleanedEmail = email.trim().toLowerCase();

    // 1. Super Admin
    if (cleanedEmail === 'superadmin@smartattend.com' && password === '123456') {
      currentUser = {
        uid: 'usr_super',
        name: 'Pak Hidayat (Super Admin)',
        email: cleanedEmail,
        role: 'super_admin',
        schoolId: 'sch_all',
        schoolName: 'Pusat SmartAttend SaaS',
        subscriptionTier: 'enterprise',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
      };
    }
    // 2. School Admin
    else if (cleanedEmail === 'admin@sekolah.sch.id' && password === '123456') {
      currentUser = {
        uid: 'usr_admin',
        name: 'Ibu Rahayu, M.Pd (Admin)',
        email: cleanedEmail,
        role: 'school_admin',
        schoolId: 'sch_1',
        schoolName: 'SMA Negeri 1 Jakarta',
        subscriptionTier: 'enterprise',
        photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop'
      };
    }
    // 3. Guru (Teacher)
    else if (cleanedEmail === 'guru@sekolah.sch.id' && password === '123456') {
      currentUser = {
        uid: 'usr_guru',
        name: 'Pak Ridwan, S.Pd (Guru)',
        email: cleanedEmail,
        role: 'guru',
        schoolId: 'sch_1',
        schoolName: 'SMA Negeri 1 Jakarta',
        subscriptionTier: 'enterprise',
        photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop'
      };
    }
    // 4. Siswa (Student)
    else if (cleanedEmail === 'siswa@sekolah.sch.id' && password === '123456') {
      currentUser = {
        uid: 'usr_siswa',
        name: 'Ahmad Dani (Siswa)',
        email: cleanedEmail,
        role: 'siswa',
        schoolId: 'sch_1',
        schoolName: 'SMA Negeri 1 Jakarta',
        subscriptionTier: 'enterprise',
        points: 950,
        photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
      };
    }
    else {
      throw new Error('auth/wrong-password');
    }

    addAuditLog(currentUser.name, `Login berhasil sebagai ${currentUser.role}`);
    notifyAuth();
    return currentUser;
  },

  logout: async () => {
    if (currentUser) {
      addAuditLog(currentUser.name, 'Logout berhasil');
    }
    currentUser = null;
    notifyAuth();
  },

  // Audit Logs Listener
  onLogsSnapshot: (listener: LogListener) => {
    logListeners.add(listener);
    listener([...activityLogs]);
    return () => { logListeners.delete(listener); };
  },

  // Sessions API
  onSessionsSnapshot: (listener: SessionListener) => {
    sessionsListeners.add(listener);
    listener([...sessions]);
    return () => { sessionsListeners.delete(listener); };
  },

  onSingleSessionSnapshot: (sessionId: string, listener: SingleSessionListener) => {
    if (!singleSessionListeners.has(sessionId)) {
      singleSessionListeners.set(sessionId, new Set());
    }
    singleSessionListeners.get(sessionId)!.add(listener);
    
    const sess = sessions.find(s => s.id === sessionId) || null;
    listener(sess);

    return () => {
      const list = singleSessionListeners.get(sessionId);
      if (list) {
        list.delete(listener);
        if (list.size === 0) singleSessionListeners.delete(sessionId);
      }
    };
  },

  addSession: async (sessionData: { 
    className: string; 
    subject: string; 
    jamPelajaran: string;
  }) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const sid = 'sess_' + Math.random().toString(36).substr(2, 9);
    
    const newSess: MockSession = {
      id: sid,
      className: sessionData.className,
      subject: sessionData.subject,
      jamPelajaran: sessionData.jamPelajaran,
      token: generateQRToken(),
      createdBy: currentUser?.uid || 'usr_guru',
      createdAt: new Date(),
      expiredAt: new Date(Date.now() + 30 * 1000),
      isActive: true,
      latitude: -6.200000,
      longitude: 106.816666,
      radius: 100
    };

    sessions.unshift(newSess);
    notifySessions();
    addAuditLog(currentUser?.name || 'Guru', `Membuat sesi absensi baru kelas ${newSess.className}`);

    // Trigger realtime scan simulation
    startStudentSimulation(sid, newSess);
    return sid;
  },

  updateSessionToken: async (sessionId: string, newToken: string, newExpiredAt: Date) => {
    const idx = sessions.findIndex(s => s.id === sessionId);
    if (idx !== -1) {
      sessions[idx] = {
        ...sessions[idx],
        token: newToken,
        expiredAt: newExpiredAt
      };
      notifySessions();
      notifySingleSession(sessionId);
    }
  },

  closeSession: async (sessionId: string) => {
    const idx = sessions.findIndex(s => s.id === sessionId);
    if (idx !== -1) {
      const cls = sessions[idx].className;
      sessions[idx] = {
        ...sessions[idx],
        isActive: false,
        token: ''
      };
      notifySessions();
      notifySingleSession(sessionId);
      addAuditLog(currentUser?.name || 'Guru', `Menutup sesi absensi kelas ${cls}`);
    }
    stopStudentSimulation(sessionId);
  },

  // Attendance API
  onAttendanceSnapshot: (sessionId: string, listener: AttendanceListener) => {
    if (!attendanceListeners.has(sessionId)) {
      attendanceListeners.set(sessionId, new Set());
    }
    attendanceListeners.get(sessionId)!.add(listener);

    const list = attendance.filter(a => a.sessionId === sessionId);
    listener(list);

    return () => {
      const list = attendanceListeners.get(sessionId);
      if (list) {
        list.delete(listener);
        if (list.size === 0) attendanceListeners.delete(sessionId);
      }
    };
  },

  onGlobalAttendanceSnapshot: (listener: GlobalAttendanceListener) => {
    globalAttendanceListeners.add(listener);
    listener([...attendance]);
    return () => { globalAttendanceListeners.delete(listener); };
  },

  // Simulated Student scanning (GPS-free QR code verify)
  scanQR: async (sessionId: string, scannedToken: string): Promise<{ success: boolean; message: string }> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const session = sessions.find(s => s.id === sessionId);
    if (!session || !session.isActive) {
      return { success: false, message: 'Sesi absensi sudah tidak aktif!' };
    }

    if (session.token !== scannedToken) {
      return { success: false, message: 'QR Code kedaluwarsa! Silakan scan ulang QR yang baru.' };
    }

    // Check duplicate check-in
    const duplicate = attendance.find(a => a.sessionId === sessionId && a.studentId === currentUser?.uid);
    if (duplicate) {
      return { success: true, message: 'Anda sudah tercatat hadir sebelumnya!' };
    }

    // Add to attendance database
    const attId = 'att_' + Math.random().toString(36).substr(2, 9);
    const newAtt: MockAttendance = {
      id: attId,
      sessionId,
      studentId: currentUser?.uid || 'usr_siswa',
      studentName: currentUser?.name || 'Ahmad Dani',
      checkedInAt: new Date(),
      status: 'Hadir',
      distance: 0,
      deviceVerified: true
    };

    attendance.unshift(newAtt);
    notifyAttendance(sessionId);
    notifyGlobalAttendance();
    addAuditLog(currentUser?.name || 'Siswa', `Berhasil melakukan scan QR absensi kelas ${session.className}`);
    
    return { success: true, message: 'Absensi lewat QR berhasil terverifikasi!' };
  },

  getGlobalAttendanceCount: (listener: (count: number) => void) => {
    const updateCount = () => {
      const teacherSessionIds = sessions.map(s => s.id);
      const count = attendance.filter(a => teacherSessionIds.includes(a.sessionId)).length;
      listener(count);
    };

    const unsubSessions = mockDb.onSessionsSnapshot(() => updateCount());
    return () => { unsubSessions(); };
  },

  // --- LMS REALTIME SUBSCRIPTION METHODS ---
  onAssignmentsSnapshot: (listener: AssignmentListener) => {
    assignmentsListeners.add(listener);
    listener([...assignments]);
    return () => { assignmentsListeners.delete(listener); };
  },

  onMaterialsSnapshot: (listener: MaterialListener) => {
    materialsListeners.add(listener);
    listener([...materials]);
    return () => { materialsListeners.delete(listener); };
  },

  onSubmissionsSnapshot: (listener: SubmissionListener) => {
    submissionsListeners.add(listener);
    listener([...submissions]);
    return () => { submissionsListeners.delete(listener); };
  },

  onAnnouncementsSnapshot: (listener: AnnouncementListener) => {
    announcementsListeners.add(listener);
    listener([...announcements]);
    return () => { announcementsListeners.delete(listener); };
  },

  // --- LMS ACTION HANDLERS ---
  addAssignment: async (data: { className: string; subject: string; title: string; description: string; deadline: Date }) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    const newAsg: MockAssignment = {
      id: 'asg_' + Math.random().toString(36).substr(2, 9),
      className: data.className,
      subject: data.subject,
      title: data.title,
      description: data.description,
      deadline: data.deadline,
      createdBy: currentUser?.uid || 'usr_guru',
      createdAt: new Date()
    };
    assignments.unshift(newAsg);
    notifyAssignments();
    addAuditLog(currentUser?.name || 'Guru', `Membuat tugas baru "${newAsg.title}" untuk kelas ${newAsg.className}`);
    return newAsg.id;
  },

  addMaterial: async (data: { className: string; subject: string; title: string; description: string; linkUrl?: string }) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newMat: MockMaterial = {
      id: 'mat_' + Math.random().toString(36).substr(2, 9),
      className: data.className,
      subject: data.subject,
      title: data.title,
      description: data.description,
      linkUrl: data.linkUrl,
      createdBy: currentUser?.uid || 'usr_guru',
      createdAt: new Date()
    };
    materials.unshift(newMat);
    notifyMaterials();
    addAuditLog(currentUser?.name || 'Guru', `Mengunggah materi belajar baru "${newMat.title}"`);
    return newMat.id;
  },

  addAnnouncement: async (data: { title: string; content: string; imageUrl?: string }) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const newAnn: MockAnnouncement = {
      id: 'ann_' + Math.random().toString(36).substr(2, 9),
      title: data.title,
      content: data.content,
      senderName: currentUser?.name || 'User',
      senderRole: currentUser?.role || 'guru',
      imageUrl: data.imageUrl,
      createdAt: new Date()
    };
    announcements.unshift(newAnn);
    notifyAnnouncements();
    addAuditLog(currentUser?.name || 'User', `Mempublikasikan pengumuman "${newAnn.title}"`);
    return newAnn.id;
  },

  // Edit / Update Announcement
  updateAnnouncement: async (id: string, data: { title: string; content: string; imageUrl?: string }) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const idx = announcements.findIndex(a => a.id === id);
    if (idx !== -1) {
      announcements[idx] = {
        ...announcements[idx],
        title: data.title,
        content: data.content,
        imageUrl: data.imageUrl
      };
      notifyAnnouncements();
      addAuditLog(currentUser?.name || 'Admin', `Mengedit pengumuman "${data.title}"`);
    }
  },

  // Delete Announcement
  deleteAnnouncement: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const ann = announcements.find(a => a.id === id);
    if (ann) {
      announcements = announcements.filter(a => a.id !== id);
      notifyAnnouncements();
      addAuditLog(currentUser?.name || 'Admin', `Menghapus pengumuman "${ann.title}"`);
    }
  },

  submitAssignment: async (assignmentId: string, answer: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const assignment = assignments.find(a => a.id === assignmentId);
    if (!assignment) throw new Error('Tugas tidak ditemukan');

    const subId = 'sub_' + Math.random().toString(36).substr(2, 9);
    const newSub: MockSubmission = {
      id: subId,
      assignmentId,
      assignmentTitle: assignment.title,
      studentId: currentUser?.uid || 'usr_siswa',
      studentName: currentUser?.name || 'Ahmad Dani',
      answer,
      status: 'submitted',
      submittedAt: new Date()
    };
    
    // Hapus submission yang lama jika ada (siswa mengumpulkan ulang)
    submissions = submissions.filter(s => !(s.assignmentId === assignmentId && s.studentId === newSub.studentId));
    
    submissions.unshift(newSub);
    notifySubmissions();
    addAuditLog(currentUser?.name || 'Siswa', `Mengumpulkan tugas "${assignment.title}"`);
    return subId;
  },

  gradeSubmission: async (submissionId: string, grade: number, feedback?: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const idx = submissions.findIndex(s => s.id === submissionId);
    if (idx !== -1) {
      submissions[idx] = {
        ...submissions[idx],
        grade,
        feedback,
        status: 'graded'
      };
      notifySubmissions();
      addAuditLog(currentUser?.name || 'Guru', `Memberikan nilai ${grade} untuk tugas ${submissions[idx].assignmentTitle} (${submissions[idx].studentName})`);
    }
  },

  // --- SUPER ADMIN / GLOBAL SAAS CONTROL REALTIME SUBSCRIPTIONS ---
  onSubjectsSnapshot: (listener: SubjectListener) => {
    subjectListeners.add(listener);
    listener([...globalSubjects]);
    return () => { subjectListeners.delete(listener); };
  },

  onSchedulesSnapshot: (listener: ScheduleListener) => {
    scheduleListeners.add(listener);
    listener([...globalSchedules]);
    return () => { scheduleListeners.delete(listener); };
  },

  onSchoolsSnapshot: (listener: SchoolListener) => {
    schoolListeners.add(listener);
    listener([...MOCK_SCHOOLS]);
    return () => { schoolListeners.delete(listener); };
  },

  // --- SUPER ADMIN GLOBAL ACTIONS ---
  // 1. School Management CRUD
  addSchool: async (name: string, tier: SubscriptionTier) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newSch = {
      id: 'sch_' + Math.random().toString(36).substr(2, 9),
      name,
      tier
    };
    MOCK_SCHOOLS.push(newSch);
    notifySchools();
    addAuditLog(currentUser?.name || 'Super Admin', `Menambahkan sekolah klien baru "${name}" (${tier.toUpperCase()})`);
    return newSch.id;
  },

  updateSchool: async (id: string, name: string, tier: SubscriptionTier) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const idx = MOCK_SCHOOLS.findIndex(s => s.id === id);
    if (idx !== -1) {
      MOCK_SCHOOLS[idx] = {
        ...MOCK_SCHOOLS[idx],
        name,
        tier
      };
      notifySchools();
      addAuditLog(currentUser?.name || 'Super Admin', `Mengubah pengaturan sekolah "${name}" menjadi paket ${tier.toUpperCase()}`);
    }
  },

  deleteSchool: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const sch = MOCK_SCHOOLS.find(s => s.id === id);
    if (sch) {
      MOCK_SCHOOLS = MOCK_SCHOOLS.filter(s => s.id !== id);
      notifySchools();
      addAuditLog(currentUser?.name || 'Super Admin', `Menghapus sekolah klien "${sch.name}" dari platform SaaS`);
    }
  },

  // 2. Subject Management CRUD
  addSubject: async (name: string) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    if (!globalSubjects.includes(name)) {
      globalSubjects.push(name);
      notifySubjects();
      addAuditLog(currentUser?.name || 'Super Admin', `Menambahkan templat mata pelajaran baru "${name}"`);
    }
  },

  updateSubject: async (oldName: string, newName: string) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const idx = globalSubjects.indexOf(oldName);
    if (idx !== -1) {
      globalSubjects[idx] = newName;
      notifySubjects();
      addAuditLog(currentUser?.name || 'Super Admin', `Mengubah templat mata pelajaran "${oldName}" menjadi "${newName}"`);
    }
  },

  deleteSubject: async (name: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    globalSubjects = globalSubjects.filter(s => s !== name);
    notifySubjects();
    addAuditLog(currentUser?.name || 'Super Admin', `Menghapus templat mata pelajaran "${name}"`);
  },

  // 3. Schedule Management CRUD
  addSchedule: async (timeStr: string) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    if (!globalSchedules.includes(timeStr)) {
      globalSchedules.push(timeStr);
      notifySchedules();
      addAuditLog(currentUser?.name || 'Super Admin', `Menambahkan opsi slot jam pelajaran baru "${timeStr}"`);
    }
  },

  updateSchedule: async (oldTime: string, newTime: string) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const idx = globalSchedules.indexOf(oldTime);
    if (idx !== -1) {
      globalSchedules[idx] = newTime;
      notifySchedules();
      addAuditLog(currentUser?.name || 'Super Admin', `Mengubah jam pelajaran "${oldTime}" menjadi "${newTime}"`);
    }
  },

  deleteSchedule: async (timeStr: string) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    globalSchedules = globalSchedules.filter(s => s !== timeStr);
    notifySchedules();
    addAuditLog(currentUser?.name || 'Super Admin', `Menghapus jam pelajaran "${timeStr}"`);
  },

  // Manual Attendance Roster Management by Teacher
  updateStudentAttendanceStatus: async (sessionId: string, studentId: string, studentName: string, status: 'Hadir' | 'Terlambat' | 'Absen') => {
    await new Promise(resolve => setTimeout(resolve, 200));
    const idx = attendance.findIndex(a => a.sessionId === sessionId && a.studentId === studentId);
    if (idx !== -1) {
      if (status === 'Absen') {
        // If teacher marks as Alfa/Absen, we can just remove the check-in record or keep it with status 'Absen'
        attendance[idx] = {
          ...attendance[idx],
          status: 'Absen',
          distance: 0
        };
      } else {
        attendance[idx] = {
          ...attendance[idx],
          status: status,
          distance: 0
        };
      }
    } else {
      const attId = 'att_man_' + Math.random().toString(36).substr(2, 9);
      attendance.unshift({
        id: attId,
        sessionId,
        studentId,
        studentName,
        checkedInAt: new Date(),
        status: status,
        distance: 0,
        deviceVerified: true
      });
    }
    notifyAttendance(sessionId);
    notifyGlobalAttendance();
    const userDisplay = currentUser?.name || 'Guru';
    addAuditLog(userDisplay, `Mengubah status kehadiran "${studentName}" menjadi "${status}" secara manual`);
  }
};

// --- REALTIME GURU SCAN SIMULATOR ON CLASSROOM (GPS-FREE QR SIMULATION) ---
const startStudentSimulation = (sessionId: string, session: MockSession) => {
  stopStudentSimulation(sessionId);

  let stdIdx = 0;
  const SIM_STUDENTS = [
    { name: 'Dewi Lestari', id: 'student_1', status: 'Hadir' as const },
    { name: 'Citra Kirana', id: 'student_2', status: 'Hadir' as const },
    { name: 'Budi Santoso', id: 'student_3', status: 'Terlambat' as const },
    { name: 'Fajar Utama', id: 'student_4', status: 'Hadir' as const },
  ];

  const run = () => {
    const delay = 4000 + Math.random() * 4000;
    const timer = setTimeout(() => {
      const curSess = sessions.find(s => s.id === sessionId);
      if (!curSess || !curSess.isActive || stdIdx >= SIM_STUDENTS.length) {
        return;
      }

      const simStudent = SIM_STUDENTS[stdIdx++];
      const attId = 'att_sim_' + Math.random().toString(36).substr(2, 9);
      const newAtt: MockAttendance = {
        id: attId,
        sessionId: sessionId,
        studentId: simStudent.id,
        studentName: simStudent.name,
        checkedInAt: new Date(),
        status: simStudent.status,
        distance: 0,
        deviceVerified: true
      };

      attendance.unshift(newAtt);
      notifyAttendance(sessionId);
      notifyGlobalAttendance();
      
      const logAction = simStudent.status === 'Hadir' 
        ? `Presensi kelas ${session.className} Berhasil (Hadir)` 
        : `Presensi kelas ${session.className} Berhasil (Terlambat)`;
      addAuditLog(simStudent.name, logAction);

      run();
    }, delay);

    studentSimulationIntervals.set(sessionId, timer);
  };

  run();
};

const stopStudentSimulation = (sessionId: string) => {
  const timer = studentSimulationIntervals.get(sessionId);
  if (timer) {
    clearTimeout(timer);
    studentSimulationIntervals.delete(sessionId);
  }
};
