'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/env';
import type { User } from '@supabase/supabase-js';

interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  avatar_url: string | null;
}

interface AuthContextValue {
  user: User | null;
  profile: Profile | null;
  isAdmin: boolean;
  isLoading: boolean;
  supabaseReady: boolean;
  refreshAuth: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  profile: null,
  isAdmin: false,
  isLoading: true,
  supabaseReady: false,
  refreshAuth: async () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const supabaseReady = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(supabaseReady);

  const loadUserDetails = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      setProfile(null);
      setIsAdmin(false);
      return;
    }
    const supabase = createClient();
    if (!supabase) return;

    const [{ data: profileData }, { data: adminData }] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', currentUser.id).maybeSingle(),
      supabase.from('admin_users').select('id').eq('user_id', currentUser.id).maybeSingle(),
    ]);

    setProfile(
      (profileData as Profile | null) ?? {
        id: currentUser.id,
        full_name: (currentUser.user_metadata?.full_name as string) ?? '',
        email: currentUser.email ?? '',
        phone: null,
        avatar_url: null,
      }
    );
    setIsAdmin(Boolean(adminData));
  }, []);

  const refreshAuth = useCallback(async () => {
    const supabase = createClient();
    if (!supabase) {
      setIsLoading(false);
      return;
    }
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser();
    setUser(currentUser);
    await loadUserDetails(currentUser);
    setIsLoading(false);
  }, [loadUserDetails]);

  useEffect(() => {
    const supabase = createClient();
    if (!supabase) {
      return;
    }

    Promise.resolve().then(() => refreshAuth());

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      loadUserDetails(nextUser);
    });

    return () => subscription.unsubscribe();
  }, [loadUserDetails, refreshAuth]);

  const signOut = useCallback(async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setProfile(null);
    setIsAdmin(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, profile, isAdmin, isLoading, supabaseReady, refreshAuth, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
