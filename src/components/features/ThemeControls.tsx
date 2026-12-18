import { useState } from 'react';
import { Moon, SlidersHorizontal, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import Modal from '@/components/features/Modal';
import AppearanceSettings from '@/components/features/AppearanceSettings';
export default function ThemeControls() {
 const [open, setOpen] = useState(false);
 const { effectiveMode, update } = useTheme();
 const toggleLabel = `Switch to ${effectiveMode === 'dark' ? 'light' : 'dark'} mode`;
 return <><div className="flex shrink-0 items-center gap-1"><button type="button" aria-label={toggleLabel} title={toggleLabel} onClick={() => update({ mode: effectiveMode === 'dark' ? 'light' : 'dark' })} className="icon-button">{effectiveMode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}</button><button type="button" aria-label="Customize appearance" title="Customize appearance" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} className="icon-button"><SlidersHorizontal size={20} /></button></div>{open && <Modal title="Customize appearance" onClose={() => setOpen(false)}><AppearanceSettings /></Modal>}</>;
}
