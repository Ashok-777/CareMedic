import { Toaster } from 'sonner';
import { useTheme } from '@/hooks/useTheme';
export default function FeedbackToaster() {
 const { effectiveMode } = useTheme();
 return <Toaster richColors theme={effectiveMode} position="bottom-right" toastOptions={{ style: { background: 'hsl(var(--card))', color: 'hsl(var(--foreground))', borderColor: 'hsl(var(--border))' } }} />;
}
