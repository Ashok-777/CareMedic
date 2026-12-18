import { createClient } from '@supabase/supabase-js';
export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY, { auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true } });
export type LiveRecord = { id: string; created_at?: string; [key: string]: unknown };
export async function getRecords(table: string): Promise<LiveRecord[]> {
 const { data, error } = await supabase.from(table).select('*').order('created_at', { ascending: false }).limit(100);
 if (error) throw new Error(error.message);
 const { data: session } = await supabase.auth.getSession();
 if (session.session) { const { error: auditError } = await supabase.rpc('care_log_access', { p_resource: table }); if(auditError) throw new Error('Record access could not be audited.'); }
 return data || [];
}
export async function createRecord(table: string, record: Record<string, unknown>) {
 const { error } = await supabase.from(table).insert(record);
 if (error) throw new Error(error.message);
}
export const displayValue = (value: unknown) => value === null || value === undefined ? 'Not recorded' : typeof value === 'boolean' ? (value ? 'Yes' : 'No') : String(value);
