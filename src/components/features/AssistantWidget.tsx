import { useRef, useState } from 'react';
import { Bot } from 'lucide-react';
import { useAssistant } from '@/hooks/useAssistant';
import { cn } from '@/lib/utils';
import AssistantPanel from '@/components/features/AssistantPanel';
export default function AssistantWidget() {
 const [open, setOpen] = useState(false); const launcher = useRef<HTMLButtonElement>(null);
 const assistant = useAssistant();
 const close = () => { setOpen(false); requestAnimationFrame(() => launcher.current?.focus()); };
 return <><button ref={launcher} type="button" onClick={() => setOpen(true)} aria-label="Open CareMedic AI assistant" aria-controls="caremedic-assistant-panel" aria-expanded={open} aria-haspopup="dialog" className={cn('assistant-launcher fixed bottom-5 right-5 z-40 flex min-h-14 items-center gap-3 rounded-2xl border border-primary/30 bg-card px-4 text-primary shadow-xl sm:bottom-6 sm:right-6',open && 'hidden')}><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent"><Bot size={23} /></span><span className="hidden text-left sm:block"><span className="block text-sm font-bold">Ask CareMedic</span><span className="block text-xs text-muted-foreground">Your workspace assistant</span></span></button>{open && <AssistantPanel assistant={assistant} onClose={close} />}</>;
}
