import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { Profile } from '../types';

interface AuthContextType {
    user: User | null;
    profile: Profile | null;
    session: Session | null;
    loading: boolean;
    signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
    signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
    signOut: () => Promise<void>;
    signInWithGoogle: () => Promise<{ error: Error | null }>;
    resetPassword: (email: string) => Promise<{ error: Error | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isSupabaseConfigured()) {
            // Demo mode - create mock user
            setProfile({
                id: 'demo-user',
                email: 'demo@vinilblue.com',
                full_name: 'Ricardo Silva',
                username: 'vinillover',
                avatar_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVpUU8Zb9r7uzTI93ch6jzCTcXhgk1eMqP9lcn3C1ljNEa3erZ27TGd47V-72zkXcXPhO91g_69bVDeO6aIQ8HTh6344ulkFDXksrU1NWqmOq195Gkxv4GhpQJbFi-4le2uZXTmJqpIjR_uBmX2jLG-lWwkh-I4SSz-eu7p0xlVelU7a2i03maHrHL4FGZOtiqKz1yxWiOZaO3NQ4JwOzDcwSt7PIvjtxufErBqRJIUXrW3JIuunLH94E81ivE_IfKElQ5ggbOUJ4',
                bio: 'Colecionador de Jazz e MPB desde 2010.',
                location: 'São Paulo, Brasil',
                is_pro: false,
                created_at: '2010-09-01',
            });
            setLoading(false);
            return;
        }

        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);
            if (session?.user) {
                fetchProfile(session.user.id);
            } else {
                setLoading(false);
            }
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
                setSession(session);
                setUser(session?.user ?? null);
                if (session?.user) {
                    await fetchProfile(session.user.id);
                } else {
                    setProfile(null);
                }
                setLoading(false);
            }
        );

        return () => subscription.unsubscribe();
    }, []);

    const fetchProfile = async (userId: string) => {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();

        if (!error && data) {
            setProfile(data);
        }
        setLoading(false);
    };

    const signIn = async (email: string, password: string) => {
        // Demo mode - accept any credentials
        if (!isSupabaseConfigured()) {
            setProfile({
                id: 'demo-user',
                email: email,
                full_name: 'Usuário Demo',
                username: 'demo',
                avatar_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVpUU8Zb9r7uzTI93ch6jzCTcXhgk1eMqP9lcn3C1ljNEa3erZ27TGd47V-72zkXcXPhO91g_69bVDeO6aIQ8HTh6344ulkFDXksrU1NWqmOq195Gkxv4GhpQJbFi-4le2uZXTmJqpIjR_uBmX2jLG-lWwkh-I4SSz-eu7p0xlVelU7a2i03maHrHL4FGZOtiqKz1yxWiOZaO3NQ4JwOzDcwSt7PIvjtxufErBqRJIUXrW3JIuunLH94E81ivE_IfKElQ5ggbOUJ4',
                bio: null,
                location: null,
                is_pro: false,
                created_at: new Date().toISOString(),
            });
            return { error: null };
        }
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        return { error: error as Error | null };
    };

    const signUp = async (email: string, password: string, fullName: string) => {
        // Demo mode - simulate successful signup
        if (!isSupabaseConfigured()) {
            setProfile({
                id: 'demo-user-' + Date.now(),
                email: email,
                full_name: fullName,
                username: fullName.toLowerCase().replace(/\s+/g, ''),
                avatar_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVpUU8Zb9r7uzTI93ch6jzCTcXhgk1eMqP9lcn3C1ljNEa3erZ27TGd47V-72zkXcXPhO91g_69bVDeO6aIQ8HTh6344ulkFDXksrU1NWqmOq195Gkxv4GhpQJbFi-4le2uZXTmJqpIjR_uBmX2jLG-lWwkh-I4SSz-eu7p0xlVelU7a2i03maHrHL4FGZOtiqKz1yxWiOZaO3NQ4JwOzDcwSt7PIvjtxufErBqRJIUXrW3JIuunLH94E81ivE_IfKElQ5ggbOUJ4',
                bio: null,
                location: null,
                is_pro: false,
                created_at: new Date().toISOString(),
            });
            return { error: null };
        }
        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { full_name: fullName },
            },
        });
        return { error: error as Error | null };
    };

    const signOut = async () => {
        if (!isSupabaseConfigured()) {
            // In demo mode, just reset the profile
            setProfile(null);
            setUser(null);
            setSession(null);
            return;
        }
        await supabase.auth.signOut();
        setUser(null);
        setProfile(null);
        setSession(null);
    };

    const signInWithGoogle = async () => {
        // Demo mode - simulate Google login
        if (!isSupabaseConfigured()) {
            setProfile({
                id: 'demo-google-user',
                email: 'google@demo.com',
                full_name: 'Google User',
                username: 'googleuser',
                avatar_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVpUU8Zb9r7uzTI93ch6jzCTcXhgk1eMqP9lcn3C1ljNEa3erZ27TGd47V-72zkXcXPhO91g_69bVDeO6aIQ8HTh6344ulkFDXksrU1NWqmOq195Gkxv4GhpQJbFi-4le2uZXTmJqpIjR_uBmX2jLG-lWwkh-I4SSz-eu7p0xlVelU7a2i03maHrHL4FGZOtiqKz1yxWiOZaO3NQ4JwOzDcwSt7PIvjtxufErBqRJIUXrW3JIuunLH94E81ivE_IfKElQ5ggbOUJ4',
                bio: null,
                location: null,
                is_pro: false,
                created_at: new Date().toISOString(),
            });
            return { error: null };
        }
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/collection`,
            },
        });
        return { error: error as Error | null };
    };

    const resetPassword = async (email: string) => {
        // Demo mode - simulate password reset
        if (!isSupabaseConfigured()) {
            return { error: null };
        }
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
        });
        return { error: error as Error | null };
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                profile,
                session,
                loading,
                signIn,
                signUp,
                signOut,
                signInWithGoogle,
                resetPassword,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
