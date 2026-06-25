import { create } from 'zustand';

export type UserRole = 'super_admin' | 'school_admin' | 'guru' | 'siswa';
export type SubscriptionTier = 'free' | 'pro' | 'enterprise';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  schoolId: string;
  schoolName: string;
  phone?: string;
  photoUrl?: string;
  subscriptionTier: SubscriptionTier;
  points?: number;
  createdAt: Date;
}

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: UserProfile | null;
  biometricEnabled: boolean;
  sessionToken: string | null;
  login: (profile: UserProfile, token?: string) => void;
  logout: () => void;
  setLoading: (value: boolean) => void;
  toggleBiometrics: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isLoading: false,
  user: null,
  biometricEnabled: true,
  sessionToken: null,

  login: (profile: UserProfile, token: string | null = null) =>
    set({
      isAuthenticated: true,
      user: profile,
      sessionToken: token,
      isLoading: false,
    }),

  logout: () =>
    set({
      isAuthenticated: false,
      user: null,
      sessionToken: null,
      isLoading: false,
    }),

  setLoading: (value: boolean) => set({ isLoading: value }),

  toggleBiometrics: () => set((state) => ({ biometricEnabled: !state.biometricEnabled })),

  updateProfile: (updatedProfile: Partial<UserProfile>) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updatedProfile } : null,
    })),
}));
