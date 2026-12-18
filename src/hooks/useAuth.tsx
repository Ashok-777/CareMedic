import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/lib/api';
import { toast } from 'sonner';
interface AuthState { user: User | null; role: string; loading: boolean; signOut: () => Promise<void> }
const AuthContext = createContext<AuthState>({ user: null, role: 'patient', loading: true, signOut: async () => {} });
export function AuthProvider({ children }: { children: ReactNode }) {
 const [user, setUser] = useState<User | null>(null); const [role, setRole] = useState('patient'); const [loading, setLoading] = useState(true);
 useEffect(() => {
  let mounted = true;
  const apply = (next: User | null) => { if (!mounted) return; setUser(next); setRole('patient'); setLoading(false); };
  supabase.auth.getSession().then(({ data, error }) => { if(error) toast.error(error.message); apply(data.session?.user || null); });
  const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => apply(session?.user || null));
  return () => { mounted = false; subscription.unsubscribe(); };
 }, []);
 useEffect(() => { let mounted = true; if(user) supabase.from('care_roles').select('role').eq('user_id',user.id).maybeSingle().then(({data,error}) => { if(error) toast.error('Unable to verify staff role. Patient access only.'); if(mounted) setRole(data?.role || 'patient'); }); return () => { mounted=false; }; }, [user]);
 const signOut = async () => { const { error } = await supabase.auth.signOut(); if(error) toast.error(error.message); else toast.success('Signed out securely.'); };
 return <AuthContext.Provider value={{user, role, loading, signOut}}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
