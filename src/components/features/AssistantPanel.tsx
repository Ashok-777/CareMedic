import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Database, ShieldCheck, Trash2, X } from 'lucide-react';
import type { AssistantState } from '@/types/assistant';
import AssistantWelcome from '@/components/features/AssistantWelcome';
import AssistantMessages from '@/components/features/AssistantMessages';
import AssistantComposer from '@/components/forms/AssistantComposer';
interface AssistantPanelProps { assistant: AssistantState; onClose: () => void }
export default function AssistantPanel({ assistant, onClose }: AssistantPanelProps) {
 const close = useRef<HTMLButtonElement>(null); const [confirmClear, setConfirmClear] = useState(false);
 useEffect(() => { close.current?.focus(); }, []);
 const { messages, pending, error, source, send, retry, clear } = assistant;
 return <section id="caremedic-assistant-panel" role="dialog" aria-modal="false" aria-labelledby="assistant-title" onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); onClose(); } }} className="assistant-panel fixed bottom-4 right-4 z-50 flex w-[calc(100%-32px)] max-w-[440px] flex-col overflow-hidden rounded-2xl border bg-card shadow-2xl sm:bottom-6 sm:right-6"><header className="flex items-center justify-between gap-2 border-b bg-secondary px-4 py-3"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl border bg-card text-primary"><Bot size={23} /></span><div><h2 id="assistant-title" className="font-bold">CareMedic assistant</h2><p className="text-xs text-muted-foreground">Powered by OnSpace AI</p></div></div><div className="flex gap-1"><button type="button" aria-label="Clear conversation" title="Clear conversation" disabled={!messages.length} onClick={() => setConfirmClear(value => !value)} className="icon-button"><Trash2 size={18} /></button><button ref={close} type="button" aria-label="Close AI assistant" onClick={onClose} className="icon-button"><X size={20} /></button></div></header>
  {confirmClear && <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-background px-4 py-3"><p className="text-sm">Clear this conversation?</p><div className="flex gap-1"><button type="button" onClick={() => { clear(); setConfirmClear(false); }} className="btn-secondary text-sm">Clear</button><button type="button" onClick={() => setConfirmClear(false)} className="btn text-sm">Cancel</button></div></div>}
  <div className="border-b px-4 py-3"><p className="flex gap-2 text-xs leading-5 text-muted-foreground"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-primary" />Messages are sent to OnSpace AI. Do not include names, medical records, identifiers, or other sensitive data. For immediate danger, contact local emergency services.</p></div>
  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{messages.length ? <AssistantMessages messages={messages} pending={pending} error={error} onRetry={() => void retry()} /> : <AssistantWelcome onAsk={text => void send(text)} />}</div>
  {source && <p className="flex items-start gap-2 border-t px-4 py-2 text-xs leading-5 text-muted-foreground"><Database size={14} className="mt-1 shrink-0" /><span>Source: {source.label}<br />{source.available && source.syncedAt ? `Last sync ${new Date(source.syncedAt).toLocaleTimeString()}` : 'Live records unavailable. Workflow guidance only.'}</span></p>}
  {messages.length > 0 && <nav aria-label="Assistant workflow links" className="flex gap-2 overflow-x-auto border-t px-4 py-2 text-sm"><Link to="/workspace/appointments" className="btn-secondary shrink-0 text-xs">Appointments</Link><Link to="/workspace/alerts" className="btn-secondary shrink-0 text-xs">Medical alerts</Link><Link to="/workspace/emergencies" className="btn-secondary shrink-0 text-xs">Emergency reporting</Link></nav>}
  <AssistantComposer pending={pending} onSend={send} />
 </section>;
}
