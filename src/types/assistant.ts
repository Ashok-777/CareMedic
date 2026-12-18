export interface ChatMessage { id: string; role: 'user' | 'assistant'; content: string }
export interface AssistantSource { label: string; syncedAt: string | null; available: boolean }
export interface AssistantReply { message: string; source: AssistantSource; requestId: string }
export interface AssistantState { messages: ChatMessage[]; pending: boolean; error: string | null; source: AssistantSource | null; send: (text: string) => Promise<void>; retry: () => Promise<void>; clear: () => void }
