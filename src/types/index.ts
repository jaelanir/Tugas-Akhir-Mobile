export interface Biodata {
  fullName: string;
  birthPlace: string;
  birthDate: string;
  gender: string;
  address: string;
  email: string;
  phoneNumber: string;
  certificates: string[];
  skills: string[];
  aspiration: string;
  religion?: string;
  nationality?: string;
  maritalStatus?: string;
  instagram?: string;
}

export interface Education {
  id: string;
  schoolName: string;
  startYear: string;
  endYear: string;
  major?: string;
  description: string;
}

export interface Activity {
  id: string;
  activityName: string;
  category: 'Kuliah' | 'Kerja';
  time: string;
  location: string;
  description: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}
