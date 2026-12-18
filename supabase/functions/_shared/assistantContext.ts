import { createClient } from 'npm:@supabase/supabase-js@2';
export async function getPublicContext(url: string, anonKey: string) {
 const client = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
 const results = await Promise.all([
  client.from('care_staff').select('name,department,specialization,available,verified_at', { count: 'exact' }).not('verified_at', 'is', null).order('name').limit(8),
  client.from('care_rooms').select('id', { count: 'exact', head: true }).eq('status', 'Available'),
  client.from('care_alerts').select('title,description,severity,type,verified_at,expires_at').not('verified_at', 'is', null).gt('expires_at', new Date().toISOString()).order('created_at', { ascending: false }).limit(5),
  client.from('care_protocols').select('title,category,verified_at').order('title').limit(8),
  client.from('care_blood_banks').select('id', { count: 'exact', head: true }),
 ]);
 const error = results.find(result => result.error)?.error;
 if (error) {
  console.error('CareMedic AI catalog fetch failed', { code: error.code });
  return { available: false as const, syncedAt: null, records: null };
 }
 const [doctors, rooms, alerts, protocols, banks] = results;
 return { available: true as const, syncedAt: new Date().toISOString(), records: { verifiedDoctorCount: doctors.count, doctors: doctors.data, availableRoomCount: rooms.count, activeVerifiedAlerts: alerts.data, protocolDirectory: protocols.data, verifiedBloodBankCount: banks.count, directoryLimit: 8, alertLimit: 5 } };
}
