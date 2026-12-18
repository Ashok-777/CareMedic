import { FunctionsHttpError } from '@supabase/supabase-js';
import { z } from 'zod';
import { supabase } from '@/lib/api';
import type { AssistantReply, ChatMessage } from '@/types/assistant';
export const chatInputSchema = z.object({ message: z.string().trim().min(1, 'Enter a question.').max(2000, 'Keep your question under 2,000 characters.') });
const replySchema = z.object({ message: z.string().min(1).max(16000), source: z.object({ label: z.string(), syncedAt: z.string().datetime().nullable(), available: z.boolean() }), requestId: z.string() });
export async function askAssistant(messages: ChatMessage[], path: string): Promise<AssistantReply> {
 const { data, error } = await supabase.functions.invoke<unknown>('care-assistant', { body: { messages: messages.slice(-11).map(({ role, content }) => ({ role, content })), path } });
 if (error) {
  let message = 'Unable to reach the AI assistant. Check your connection and try again.';
  if (error instanceof FunctionsHttpError) {
   try {
    const text = await error.context.text();
    const body: unknown = JSON.parse(text);
    if (body && typeof body === 'object' && 'error' in body && typeof body.error === 'string') message = body.error;
    else message = `AI service returned HTTP ${error.context.status}. Try again shortly.`;
   } catch { message = `AI service returned HTTP ${error.context.status}. Try again shortly.`; }
  }
  throw new Error(message);
 }
 const parsed = replySchema.safeParse(data);
 if (!parsed.success) throw new Error('The AI service returned an invalid response. Please retry.');
 return { message: parsed.data.message, requestId: parsed.data.requestId, source: { label: parsed.data.source.label, syncedAt: parsed.data.source.syncedAt, available: parsed.data.source.available } };
}
