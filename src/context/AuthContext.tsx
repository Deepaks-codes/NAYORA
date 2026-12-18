import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { SupportedLanguage, UserProfile, UserRole } from '../types';
import { ROUTES } from '../routes';

interface RegisterPayload {
  full_name: string;
  email: string;
  mobile: string;
  password: string;
  preferred_language: SupportedLanguage;
  state: string;
  district: string;
  village: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  login: (identifier: string, password: string) => Promise<{ ok: boolean; error?: string; role?: UserRole }>;
  register: (payload: RegisterPayload) => Promise<{ ok: boolean; error?: string; verificationRequired?: boolean }>;
  verifyRegistration: (email: string, token: string) => Promise<{ ok: boolean; error?: string }>;
  requestPasswordReset: (email: string) => Promise<{ ok: boolean; error?: string }>;
  updatePassword: (password: string) => Promise<{ ok: boolean; error?: string }>;
  selectRole: (role: UserRole) => Promise<{ ok: boolean; error?: string }>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const SESSION_KEY = 'nayora_session_user';
const USERS_KEY = 'nayora_local_users';
const PENDING_PROFILE_KEY = 'nayora_pending_profile';

const DEFAULT_DEMO_USERS: Array<UserProfile & { password: string }> = [
  {
    id: 'demo-farmer-1',
    full_name: 'Karthik Rajan',
    email: 'farmer@nayora.in',
    mobile: '9876543210',
    password: 'Password123!',
    role: 'farmer',
    preferred_language: 'en',
    state: 'Tamil Nadu',
    district: 'Coimbatore',
    village: 'Pollachi',
    verified: true,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'owner-1',
    full_name: 'Ramesh Patel',
    email: 'owner@nayora.in',
    mobile: '9876500001',
    password: 'Password123!',
    role: 'equipment_owner',
    preferred_language: 'en',
    state: 'Tamil Nadu',
    district: 'Coimbatore',
    village: 'Pollachi',
    verified: true,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'expert-1',
    full_name: 'Dr. Meenakshi Sundaram',
    email: 'expert@nayora.in',
    mobile: '9876500002',
    password: 'Password123!',
    role: 'expert',
    preferred_language: 'en',
    state: 'Tamil Nadu',
    district: 'Coimbatore',
    village: 'TNAU Campus',
    verified: true,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'buyer-1',
    full_name: 'Arvind Agro Exports',
    email: 'buyer@nayora.in',
    mobile: '9876500003',
    password: 'Password123!',
    role: 'buyer',
    preferred_language: 'en',
    state: 'Karnataka',
    district: 'Bengaluru',
    village: 'Yeshwanthpur',
    verified: true,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'admin-1',
    full_name: 'NAYORA Platform Admin',
    email: 'admin@nayora.in',
    mobile: '9876500004',
    password: 'Password123!',
    role: 'platform_admin',
    preferred_language: 'en',
    state: 'Tamil Nadu',
    district: 'Chennai',
    village: 'Guindy',
    verified: true,
    created_at: '2026-01-01T00:00:00Z',
  },
];

function getLocalUsers(): Array<UserProfile & { password: string }> {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_DEMO_USERS));
      return DEFAULT_DEMO_USERS;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_DEMO_USERS;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (isSupabaseConfigured && supabase) {
        const { data } = await supabase.auth.getSession();
        if (data.session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.session.user.id)
            .single();
          if (profile) {
            setUser(profile as UserProfile);
          }
        }
      } else {
        const saved = localStorage.getItem(SESSION_KEY);
        if (saved) {
          try {
            setUser(JSON.parse(saved));
          } catch {
            localStorage.removeItem(SESSION_KEY);
          }
        }
      }
      setLoading(false);
    };
    init();
  }, []);

  const login = async (identifier: string, password: string) => {
    if (isSupabaseConfigured && supabase) {
      let email = identifier.trim();
      if (!email.includes('@')) {
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('email')
          .eq('mobile', email)
          .maybeSingle();
        if (profileError) return { ok: false, error: profileError.message };
        if (!profile?.email) {
          return { ok: false, error: 'Invalid email/mobile or password.' };
        }
        email = profile.email;
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) return { ok: false, error: error.message };
      if (data.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();
        if (profile) {
          setUser(profile as UserProfile);
          return { ok: true, role: (profile as UserProfile).role };
        }
      }
      return { ok: false, error: 'Profile not found.' };
    }

    const users = getLocalUsers();
    const match = users.find(
      (u) =>
        (u.email.toLowerCase() === identifier.trim().toLowerCase() ||
          u.mobile === identifier.trim()) &&
        u.password === password
    );
    if (!match) {
      return { ok: false, error: 'Invalid email/mobile or password.' };
    }
    const { password: _p, ...profile } = match;
    setUser(profile);
    localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
    return { ok: true, role: profile.role };
  };

  const register = async (payload: RegisterPayload) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: payload.email,
        password: payload.password,
        options: {
          data: {
            full_name: payload.full_name,
            mobile: payload.mobile,
            preferred_language: payload.preferred_language,
            state: payload.state,
            district: payload.district,
            village: payload.village,
          },
        },
      });
      if (error) return { ok: false, error: error.message };
      if (!data.user) {
        return { ok: false, error: 'Account creation did not return a user.' };
      }

      const profile: UserProfile = {
        id: data.user.id,
        full_name: payload.full_name,
        email: data.user.email || payload.email,
        mobile: payload.mobile,
        role: 'farmer',
        preferred_language: payload.preferred_language,
        state: payload.state,
        district: payload.district,
        village: payload.village,
        verified: Boolean(data.user.email_confirmed_at),
        created_at: data.user.created_at,
      };
      if (!data.session) {
        const { password: _password, ...pendingProfile } = payload;
        sessionStorage.setItem(PENDING_PROFILE_KEY, JSON.stringify(pendingProfile));
        return { ok: true, verificationRequired: true };
      }

      const { data: savedProfile, error: profileError } = await supabase
        .from('profiles')
        .upsert(profile)
        .select('*')
        .single();
      if (profileError) {
        await supabase.auth.signOut();
        return { ok: false, error: profileError.message };
      }
      setUser(savedProfile as UserProfile);
      return { ok: true };
    }

    const users = getLocalUsers();
    if (users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser: UserProfile & { password: string } = {
      id: `user-${Date.now()}`,
      full_name: payload.full_name,
      email: payload.email,
      mobile: payload.mobile,
      password: payload.password,
      role: 'farmer',
      preferred_language: payload.preferred_language,
      state: payload.state,
      district: payload.district,
      village: payload.village,
      verified: false,
      created_at: new Date().toISOString(),
    };
    const updated = [...users, newUser];
    localStorage.setItem(USERS_KEY, JSON.stringify(updated));
    const { password: _p, ...profile } = newUser;
    setUser(profile);
    localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
    return { ok: true };
  };

  const verifyRegistration = async (email: string, token: string) => {
    if (!isSupabaseConfigured || !supabase) {
      return { ok: false, error: 'Email verification is unavailable in local demo mode.' };
    }

    const { data, error } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: token.trim(),
      type: 'signup',
    });
    if (error) return { ok: false, error: error.message };
    if (!data.user) return { ok: false, error: 'Verification did not return an authenticated user.' };

    let pendingProfile: Partial<RegisterPayload> = {};
    const savedProfile = sessionStorage.getItem(PENDING_PROFILE_KEY);
    if (savedProfile) {
      try {
        pendingProfile = JSON.parse(savedProfile);
      } catch {
        sessionStorage.removeItem(PENDING_PROFILE_KEY);
      }
    }

    const userEmail = data.user.email || email.trim();
    if (
      pendingProfile.email &&
      pendingProfile.email.toLowerCase() !== userEmail.toLowerCase()
    ) {
      await supabase.auth.signOut();
      return { ok: false, error: 'The verification code does not match this registration email.' };
    }

    const metadata = data.user.user_metadata || {};
    const profile: UserProfile = {
      id: data.user.id,
      full_name: pendingProfile.full_name || metadata.full_name || '',
      email: userEmail,
      mobile: pendingProfile.mobile || metadata.mobile || '',
      role: 'farmer',
      preferred_language: pendingProfile.preferred_language || metadata.preferred_language || 'en',
      state: pendingProfile.state || metadata.state || '',
      district: pendingProfile.district || metadata.district || '',
      village: pendingProfile.village || metadata.village || '',
      verified: true,
      created_at: data.user.created_at,
    };

    const { data: saved, error: profileError } = await supabase
      .from('profiles')
      .upsert(profile)
      .select('*')
      .single();
    if (profileError) return { ok: false, error: profileError.message };

    sessionStorage.removeItem(PENDING_PROFILE_KEY);
    setUser(saved as UserProfile);
    return { ok: true };
  };

  const requestPasswordReset = async (email: string) => {
    if (!isSupabaseConfigured || !supabase) {
      return { ok: false, error: 'Password reset is unavailable in local demo mode.' };
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: new URL(ROUTES.updatePassword, window.location.origin).toString(),
    });
    return error ? { ok: false, error: error.message } : { ok: true };
  };

  const updatePassword = async (password: string) => {
    if (!isSupabaseConfigured || !supabase) {
      return { ok: false, error: 'Password updates are unavailable in local demo mode.' };
    }

    const { error } = await supabase.auth.updateUser({ password });
    return error ? { ok: false, error: error.message } : { ok: true };
  };

  const selectRole = async (role: UserRole) => {
    // Prevent self-assignment of privileged admin roles
    if (role === 'agri_admin' || role === 'platform_admin') {
      return {
        ok: false,
        error: 'Administrator roles cannot be self-assigned. Contact platform support.',
      };
    }
    if (!user) return { ok: false, error: 'Not authenticated.' };
    await updateProfile({ role });
    return { ok: true };
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    if (isSupabaseConfigured && supabase) {
      await supabase.from('profiles').update(updates).eq('id', user.id);
    } else {
      localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
      const users = getLocalUsers().map((u) =>
        u.id === user.id ? { ...u, ...updates } : u
      );
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        verifyRegistration,
        requestPasswordReset,
        updatePassword,
        selectRole,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export function getRoleHomeRoute(role: UserRole): string {
  switch (role) {
    case 'equipment_owner':
      return ROUTES.ownerDashboard;
    case 'expert':
      return ROUTES.expertDashboard;
    case 'buyer':
      return ROUTES.buyerDashboard;
    case 'agri_admin':
    case 'platform_admin':
      return ROUTES.admin;
    case 'farmer':
    default:
      return ROUTES.dashboard;
  }
}
