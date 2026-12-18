import { useState, type ReactNode } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import AssistantWidget from '@/components/features/AssistantWidget';
export default function WorkspaceLayout({children}:{children:ReactNode}){
 const [open,setOpen]=useState(false);
 return <div className="min-h-screen"><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-card focus:p-4">Skip to content</a><Sidebar open={open} onClose={()=>setOpen(false)}/><div className="lg:ml-[248px]"><Header onMenu={()=>setOpen(true)}/><main id="main-content" className="mx-auto max-w-[1600px] p-5 md:p-7 lg:p-9">{children}</main><footer className="flex flex-wrap justify-between gap-3 px-5 pb-28 text-xs text-muted-foreground lg:px-9"><span>© {new Date().getFullYear()} CareMedic. Connected care, considered.</span><span>Verified sources only · Never simulated</span></footer></div><AssistantWidget/></div>;
}
