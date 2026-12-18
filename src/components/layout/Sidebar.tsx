import { NavLink, Link } from 'react-router-dom';
import { HeartPulse, ChevronRight, ShieldCheck, X, CircleHelp } from 'lucide-react';
import { MODULES } from '@/constants/modules';
import { cn } from '@/lib/utils';
interface SidebarProps { open: boolean; onClose: () => void }
export default function Sidebar({open,onClose}:SidebarProps){
 const groups=['Workspace','Hospital management','Emergency & care','Administration'];
 return <><button aria-label="Close navigation" onClick={onClose} className={`${open?'fixed':'hidden'} inset-0 z-30 bg-foreground/30 lg:hidden`}/><aside className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r bg-card transition-transform duration-200 lg:translate-x-0 ${open?'translate-x-0':'-translate-x-full'}`}>
  <Link to="/" onClick={onClose} className="flex h-[88px] items-center gap-3 px-6"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><HeartPulse size={25} strokeWidth={2}/></span><span className="brand text-[23px] font-extrabold tracking-[-1px]">Care<span className="text-primary">Medic</span></span></Link>
  <button aria-label="Close menu" onClick={onClose} className="icon-button absolute right-2 top-1 lg:hidden"><X size={18}/></button>
  <div className="mx-5 mb-5 flex items-center gap-3 rounded-xl border bg-background px-3 py-3"><div className="flex h-9 w-9 items-center justify-center rounded-lg border bg-card"><HeartPulse size={18} className="text-primary"/></div><div><p className="text-xs font-semibold">Hospital workspace</p><p className="mt-0.5 text-[11px] text-muted-foreground">Secure care operations</p></div><ChevronRight size={14} className="ml-auto text-muted-foreground"/></div>
  <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3 pb-4">{groups.map(group=><div key={group} className="mb-5"><p className="eyebrow mb-2 px-3 text-[9px]">{group}</p>{MODULES.filter(m=>m.group===group).map(m=><NavLink key={m.key} to={m.key==='overview'?'/':`/workspace/${m.key}`} onClick={onClose} className={({isActive})=>cn('nav-link mb-1 flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium',isActive?'is-active bg-accent text-primary font-bold':'text-muted-foreground')}><m.icon size={17} strokeWidth={1.8} className="shrink-0"/><span>{m.title}</span></NavLink>)}</div>)}</nav>
  <div className="border-t p-5"><Link to="/help" onClick={onClose} className="nav-link flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm font-medium text-muted-foreground"><CircleHelp size={17}/>Help & configuration</Link><div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground"><ShieldCheck size={13} className="text-primary"/>Role-based access protected</div></div>
 </aside></>;
}
