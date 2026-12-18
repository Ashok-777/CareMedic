import { RefreshCw, Database, AlertCircle } from 'lucide-react';
interface SourceProps { updatedAt: number; pending?: boolean; error?: boolean; onRefresh: () => void; label?: string }
export default function SourceStatus({updatedAt,pending,error,onRefresh,label='OnSpace Cloud · PostgreSQL'}:SourceProps){
 return <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground"><span className="flex flex-wrap items-center gap-2">{error?<AlertCircle size={13} className="text-destructive"/>:<Database size={13}/>}<span>Source: {label}</span><span aria-hidden="true">·</span><span>{pending?'Synchronizing…':error?'Connection unavailable':updatedAt?`Last sync ${new Date(updatedAt).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'})}`:'Not synchronized'}</span></span><button onClick={onRefresh} disabled={pending} className="btn px-2 text-sm text-primary"><RefreshCw size={13}/>{pending?'Syncing':'Refresh'}</button></div>;
}
