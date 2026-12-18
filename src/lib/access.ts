import type { ModuleConfig } from '@/constants/modules';
export function canRead(module: ModuleConfig, authenticated: boolean, role: string) { return module.public || (authenticated && (!module.roles || module.roles.includes(role))); }
export function canCreate(module: ModuleConfig, authenticated: boolean, role: string) { return authenticated && !!module.fields?.length && (!module.createRoles || module.createRoles.includes(role)); }
export function telemetryState(timestamp: unknown, now: number = Date.now()) { const verified = typeof timestamp === 'string' ? Date.parse(timestamp) : NaN; return Number.isFinite(verified) && now - verified <= 60000 && verified <= now ? 'Verified signal' : 'Signal lost'; }
export function formatTime(timestamp: unknown) { if(typeof timestamp!=='string') return 'Not recorded'; const date=new Date(timestamp); return Number.isNaN(date.getTime()) ? 'Not recorded' : date.toLocaleString(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}); }
