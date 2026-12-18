import { useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { LockKeyhole } from 'lucide-react';
import type { ModuleConfig } from '@/constants/modules';
import { columnLabel } from '@/constants/modules';
import { supabase, displayValue, type LiveRecord } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { useRecords } from '@/hooks/useRecords';
import { formatTime, telemetryState } from '@/lib/access';
import Modal from '@/components/features/Modal';
import ProtocolChecklist from '@/components/features/ProtocolChecklist';
export default function RecordTable({module,records}:{module:ModuleConfig;records:LiveRecord[]}){
 const {user}=useAuth();const client=useQueryClient();const [now,setNow]=useState(Date.now());const [protocol,setProtocol]=useState<LiveRecord|null>(null);const doctors=useRecords(module.key==='appointments'?'care_staff':undefined);
 useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),15000);return()=>clearInterval(timer);},[]);
 const reserve=useMutation({mutationFn:async(id:string)=>{const {error}=await supabase.rpc('care_reserve_room',{p_room:id});if(error)throw new Error(error.message);},onSuccess:()=>{toast.success('Room reserved. Your booking is recorded.');void client.invalidateQueries({queryKey:['records']});void client.invalidateQueries({queryKey:['overview']});},onError:(e:Error)=>toast.error(e.message)});
 const cell=(r:LiveRecord,key:string)=>{if(key==='doctor_id')return String(doctors.data?.find(d=>d.id===r[key])?.name||'Doctor record unavailable');if(key.endsWith('_at')||key==='expires_on')return formatTime(r[key]);if(key==='available')return r[key]?'Available':'Not available';return displayValue(r[key]);};
 return <><div className="overflow-x-auto"><table className="record-table w-full border-collapse text-left text-sm"><thead className="bg-background"><tr>{module.columns?.map(c=><th key={c} className="whitespace-nowrap border-b px-5 py-4 text-[11px] font-semibold text-muted-foreground">{columnLabel(c)}</th>)}{['rooms','ambulances','first-aid','alerts'].includes(module.key)&&<th className="border-b px-5 py-4 text-[11px] text-muted-foreground">{module.key==='ambulances'?'Signal':'Action / verification'}</th>}</tr></thead><tbody>{records.map(r=><tr key={r.id} className="border-b last:border-b-0 hover:bg-background/70">{module.columns?.map(c=><td key={c} className={`max-w-[280px] px-5 py-4 ${c===module.columns?.[0]?'font-semibold':'text-muted-foreground'}`}><span className={c==='status'||c==='severity'?'rounded-md border bg-background px-2 py-1 text-xs':''}>{cell(r,c)}</span></td>)}{module.key==='rooms'&&<td className="px-5 py-2">{r.status==='Available'?(user?<button onClick={()=>reserve.mutate(r.id)} disabled={reserve.isPending} className="btn-secondary text-xs">Reserve room</button>:<Link to="/login" className="btn-secondary text-xs"><LockKeyhole size={13}/>Sign in to reserve</Link>):<span className="text-xs text-muted-foreground">Not available for booking</span>}</td>}{module.key==='ambulances'&&<td className={`whitespace-nowrap px-5 py-4 text-xs ${telemetryState(r.verified_at,now)==='Signal lost'?'text-destructive':'text-primary'}`}>{telemetryState(r.verified_at,now)}<p className="mt-1 text-[10px] text-muted-foreground">Last verified: {formatTime(r.verified_at)}</p></td>}{module.key==='first-aid'&&<td className="px-5 py-2"><button onClick={()=>setProtocol(r)} className="btn-secondary text-xs">Open checklist</button></td>}{module.key==='alerts'&&<td className="px-5 py-4 text-xs text-muted-foreground">{r.verified_at?'Verified':'Unverified alert'}</td>}</tr>)}</tbody></table></div>{protocol&&<Modal title={String(protocol.title)} onClose={()=>setProtocol(null)}><ProtocolChecklist protocol={protocol}/></Modal>}</>;
}
