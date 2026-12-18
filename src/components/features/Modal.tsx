import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
interface ModalProps { title: string; children: ReactNode; onClose: () => void }
export default function Modal({title,children,onClose}:ModalProps){
 const ref=useRef<HTMLDialogElement>(null); const titleId=useId();
 useEffect(()=>{const dialog=ref.current; dialog?.showModal(); return ()=>dialog?.close();},[]);
 return <dialog ref={ref} aria-labelledby={titleId} onCancel={onClose} className="w-[calc(100%-32px)] max-w-lg rounded-2xl border bg-card p-0 text-foreground shadow-xl backdrop:bg-foreground/40"><div className="flex items-center justify-between border-b px-6 py-4"><h2 id={titleId} className="text-lg font-bold">{title}</h2><button onClick={onClose} aria-label="Close dialog" className="icon-button"><X size={20}/></button></div><div className="max-h-[75vh] overflow-auto p-6">{children}</div></dialog>;
}
