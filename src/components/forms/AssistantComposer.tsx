import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, AlertCircle } from 'lucide-react';
import { chatInputSchema } from '@/lib/assistant';
interface AssistantComposerProps { pending: boolean; onSend: (text: string) => Promise<void> }
interface QuestionInput { message: string }
export default function AssistantComposer({ pending, onSend }: AssistantComposerProps) {
 const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<QuestionInput>({ resolver: zodResolver(chatInputSchema), defaultValues: { message: '' } });
 const text = watch('message');
 const submit = handleSubmit(async ({ message }) => { reset(); await onSend(message); });
 return <form onSubmit={submit} className="border-t bg-card px-4 pb-4 pt-3"><label htmlFor="assistant-question" className="mb-2 block text-sm font-semibold">Your question</label><div className="flex items-end gap-2"><textarea id="assistant-question" {...register('message')} maxLength={2000} rows={2} disabled={pending} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'assistant-question-error' : 'assistant-question-hint'} placeholder="Ask about your CareMedic workspace…" onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); if (!pending) void submit(); } }} className="field max-h-32 min-h-[72px] resize-none py-3 text-base disabled:opacity-50" /><button type="submit" disabled={pending || !text.trim()} aria-label={pending ? 'Waiting for response' : 'Send question'} className="btn-primary h-12 shrink-0 px-3"><Send size={19} /></button></div>{errors.message && <p id="assistant-question-error" role="alert" className="mt-2 flex items-center gap-1 text-sm text-destructive"><AlertCircle size={14} />{errors.message.message}</p>}<p id="assistant-question-hint" className="mt-2 text-xs leading-5 text-muted-foreground">Enter to send · Shift + Enter for a new line · {text.length}/2,000</p></form>;
}
