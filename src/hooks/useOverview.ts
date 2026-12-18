import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
export function useOverview(){
 const {user}=useAuth();
 return useQuery({queryKey:['overview',user?.id],queryFn:async()=>{
  const rooms=await supabase.from('care_rooms').select('*',{count:'exact',head:true});
  const doctors=await supabase.from('care_staff').select('*',{count:'exact',head:true}).not('verified_at','is',null);
  const alerts=await supabase.from('care_alerts').select('*').gt('expires_at',new Date().toISOString()).order('created_at',{ascending:false}).limit(3);
  if(rooms.error) throw new Error(rooms.error.message); if(doctors.error) throw new Error(doctors.error.message); if(alerts.error) throw new Error(alerts.error.message);
  const emergencies=user?await supabase.from('care_emergencies').select('*',{count:'exact',head:true}).eq('status','Reported'):null;
  if(emergencies?.error) throw new Error(emergencies.error.message);
  return {rooms:rooms.count,doctors:doctors.count,alerts:alerts.data,emergencies:emergencies?.count??null};
 },refetchInterval:15000,retry:1});
}
