import { Link } from 'react-router-dom';
import { CalendarDays, LockKeyhole, ArrowUpRight } from 'lucide-react';
import { useOverview } from '@/hooks/useOverview';
import { useAuth } from '@/hooks/useAuth';
import OverviewHero from '@/components/features/OverviewHero';
import OverviewMetrics from '@/components/features/OverviewMetrics';
import QuickActions from '@/components/features/QuickActions';
import EmergencyPanel from '@/components/features/EmergencyPanel';
import ServiceHealth from '@/components/features/ServiceHealth';
import OverviewAlerts from '@/components/features/OverviewAlerts';
import SourceStatus from '@/components/features/SourceStatus';
export default function Overview(){
 const query=useOverview(); const {user}=useAuth(); const date=new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'});
 return <><div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><div className="mb-2 flex items-center gap-2"><h1 className="text-[25px] font-extrabold tracking-[-0.8px]">Hospital overview</h1><span className="rounded-md border border-primary/15 bg-accent px-2 py-1 text-[9px] font-semibold text-primary">Live workspace</span></div><p className="text-xs text-muted-foreground">Your people, your resources, your care. In one place.</p></div><span className="flex items-center gap-2 text-[10px] text-muted-foreground"><CalendarDays size={14}/>{date}</span></div>
 <SourceStatus updatedAt={query.dataUpdatedAt} pending={query.isPending} error={query.isError} onRefresh={()=>void query.refetch()}/>
 <div className="mt-3"><OverviewHero/></div><OverviewMetrics rooms={query.data?.rooms} doctors={query.data?.doctors} emergencies={query.data?.emergencies??null} pending={query.isPending} error={query.isError}/>
 <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]"><div className="space-y-6"><QuickActions/><OverviewAlerts alerts={query.data?.alerts||[]} pending={query.isPending} error={query.isError}/></div><div className="space-y-6"><EmergencyPanel/><ServiceHealth connected={query.isSuccess} pending={query.isPending}/></div></div>
 <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed bg-card/50 px-5 py-3"><div className="flex items-center gap-3"><LockKeyhole size={16} className="text-primary"/><p className="text-[11px] text-muted-foreground">{user?'Your dashboard follows your verified role and database permissions.':'Clinical records and staff operations are restricted to authorized accounts.'}</p></div><Link to={user?'/help':'/login'} className="flex min-h-11 items-center gap-2 text-[11px] font-semibold text-primary">{user?'Access information':'Sign in to continue'}<ArrowUpRight size={13}/></Link></div>
 </>;
}
