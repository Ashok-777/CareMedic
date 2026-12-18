export interface AssistantMessage { role: 'user' | 'assistant'; content: string }
export interface AssistantInput { messages: AssistantMessage[]; path: string }
const PATHS = new Set(['/', '/login', '/help', ...['patients', 'doctors', 'appointments', 'rooms', 'pharmacy', 'laboratory', 'emergencies', 'ambulances', 'first-aid', 'blood-banks', 'alerts', 'billing', 'audit'].map(key => `/workspace/${key}`)]);
export function validateInput(value: unknown): AssistantInput | null {
 if (!value || typeof value !== 'object') return null;
 const item = value as Record<string, unknown>;
 if (!Array.isArray(item.messages) || !item.messages.length || item.messages.length > 11) return null;
 const messages: AssistantMessage[] = [];
 for (const entry of item.messages) {
  if (!entry || typeof entry !== 'object') return null;
  const message = entry as Record<string, unknown>;
  const expectedRole = messages.length % 2 === 0 ? 'user' : 'assistant';
  if (message.role !== expectedRole || typeof message.content !== 'string' || !message.content.trim() || message.content.length > (expectedRole === 'user' ? 2000 : 16000)) return null;
  messages.push({ role: expectedRole, content: message.content.trim() });
 }
 if (messages[messages.length - 1].role !== 'user' || messages.reduce((sum, message) => sum + message.content.length, 0) > 40000) return null;
 return { messages, path: typeof item.path === 'string' && PATHS.has(item.path) ? item.path : '/' };
}
