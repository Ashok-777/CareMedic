import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { askAssistant, chatInputSchema } from '@/lib/assistant';
import type { AssistantSource, AssistantState, ChatMessage } from '@/types/assistant';
export function useAssistant(): AssistantState {
 const { pathname } = useLocation();
 const { user } = useAuth();
 const [messages, setMessages] = useState<ChatMessage[]>([]);
 const [pending, setPending] = useState(false);
 const [error, setError] = useState<string | null>(null);
 const [source, setSource] = useState<AssistantSource | null>(null);
 const requestId = useRef(0);
 const busy = useRef(false);
 const clear = useCallback(() => {
  requestId.current++;
  busy.current = false;
  setMessages([]); setPending(false); setError(null); setSource(null);
 }, []);
 useEffect(() => {
  clear();
  return () => { requestId.current++; busy.current = false; };
 }, [user?.id, clear]);
 const request = useCallback(async (conversation: ChatMessage[]) => {
  if (busy.current) return;
  busy.current = true;
  const current = ++requestId.current;
  setPending(true); setError(null);
  console.log('CareMedic AI request started', { turnCount: conversation.length });
  try {
   const reply = await askAssistant(conversation, pathname);
   if (current !== requestId.current) return;
   const replyMessage: ChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: reply.message };
   setMessages([...conversation, replyMessage].slice(-24));
   setSource(reply.source);
   console.log('CareMedic AI response received', { requestId: reply.requestId, sourceAvailable: reply.source.available });
  } catch (failure) {
   if (current !== requestId.current) return;
   const message = failure instanceof Error ? failure.message : 'The assistant could not respond. Please retry.';
   setError(message); toast.error(message);
  } finally {
   if (current === requestId.current) { busy.current = false; setPending(false); }
  }
 }, [pathname]);
 const send = useCallback(async (text: string) => {
  if (busy.current) return;
  const parsed = chatInputSchema.safeParse({ message: text });
  if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
  const last = messages[messages.length - 1];
  const base = last?.role === 'user' ? messages.slice(0, -1) : messages;
  const nextMessage: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: parsed.data.message };
  const conversation = [...base, nextMessage];
  setMessages(conversation);
  await request(conversation);
 }, [messages, request]);
 const retry = useCallback(async () => {
  if (messages[messages.length - 1]?.role === 'user') await request(messages);
 }, [messages, request]);
 return { messages, pending, error, source, send, retry, clear };
}
