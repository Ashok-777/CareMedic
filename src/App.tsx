import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WorkspaceLayout from '@/components/layout/WorkspaceLayout';
import ErrorBoundary from '@/components/features/ErrorBoundary';
const Overview=lazy(()=>import('@/pages/Overview'));
const ModulePage=lazy(()=>import('@/pages/ModulePage'));
const Login=lazy(()=>import('@/pages/Login'));
const Help=lazy(()=>import('@/pages/Help'));
const NotFound=lazy(()=>import('@/pages/NotFound'));
export default function App(){return <ErrorBoundary><BrowserRouter><WorkspaceLayout><Suspense fallback={<div aria-label="Loading workspace" className="space-y-5"><div className="h-20 rounded-2xl bg-muted"/><div className="h-60 rounded-2xl bg-muted"/><div className="h-40 rounded-2xl bg-muted"/></div>}><Routes><Route path="/" element={<Overview/>}/><Route path="/login" element={<Login/>}/><Route path="/workspace/:key" element={<ModulePage/>}/><Route path="/help" element={<Help/>}/><Route path="*" element={<NotFound/>}/></Routes></Suspense></WorkspaceLayout></BrowserRouter></ErrorBoundary>;}
