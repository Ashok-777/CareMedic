import { useEffect, useRef } from 'react';
import { AlertCircle, Bot, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/types/assistant';
interface AssistantMessagesProps { messages: ChatMessage[]; pending: boolean; error: string | null; onRetry: () => void }
export default function AssistantMessages({ messages, pending, error, onRetry }: AssistantMessagesProps) {
 const end = useRef<HTMLDivElement>(null);
 useEffect(() => { end.current?.scrollIntoView({ block: 'nearest', behavior: 'auto' }); }, [messages, pending, error]);
 return <div className="space-y-5 px-4 py-5"><div role="log" aria-label="Assistant conversation" aria-live="polite" aria-relevant="additions">{messages.map(message => <article key={message.id} className={cn('mb-5 flex flex-col', message.role === 'user' ? 'items-end' : 'items-start')}><p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">{message.role === 'assistant' && <Bot size={14} />}{message.role === 'user' ? 'You' : 'CareMedic AI · AI-generated'}</p><div className={cn('max-w-[94%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-base leading-7', message.role === 'user' ? 'bg-primary text-primary-foreground' : 'border bg-card text-foreground')}>{message.content}</div></article>)}</div>{pending && <div role="status" className="flex items-center gap-2 rounded-xl border bg-background p-4 text-sm text-muted-foreground"><Bot size={18} className="text-primary" />Checking verified sources and preparing a response…</div>}{error && <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 p-4"><p className="flex gap-2 text-sm leading-6 text-destructive"><AlertCircle size={18} className="mt-1 shrink-0" />{error}</p><button type="button" onClick={onRetry} className="btn-secondary mt-3 text-sm"><RefreshCw size={15} />Retry response</button></div>}<div ref={end} /></div>;
}
