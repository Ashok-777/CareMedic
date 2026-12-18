import { chatInputSchema } from '@/lib/assistant';
export interface AssistantTestResult { name: string; passed: true }
export function runAssistantTests(): AssistantTestResult[] {
 const results: AssistantTestResult[] = [];
 const check = (name: string, condition: boolean) => { if (!condition) throw new Error(name); results.push({ name, passed: true }); };
 check('Empty questions are rejected', !chatInputSchema.safeParse({ message: '' }).success);
 check('Whitespace-only questions are rejected', !chatInputSchema.safeParse({ message: '  \n  ' }).success);
 check('Oversized questions are rejected', !chatInputSchema.safeParse({ message: 'a'.repeat(2001) }).success);
 check('The 2,000-character boundary is accepted', chatInputSchema.safeParse({ message: 'a'.repeat(2000) }).success);
 check('Non-string input is rejected', !chatInputSchema.safeParse({ message: 42 }).success);
 const trimmed = chatInputSchema.safeParse({ message: '  How do I change appearance?  ' });
 check('Questions are trimmed', trimmed.success && trimmed.data.message === 'How do I change appearance?');
 check('Multilingual questions are accepted', chatInputSchema.safeParse({ message: 'Comment changer le thème ?' }).success);
 return results;
}
