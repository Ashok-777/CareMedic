import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, HeartPulse } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import LoginForm from '@/components/forms/LoginForm';
export default function Login(){
 const {user,loading}=useAuth();const navigate=useNavigate();
 useEffect(()=>{if(!loading&&user) navigate('/',{replace:true});},[user,loading,navigate]);
 return <div className="grid min-h-[650px] gap-10 lg:grid-cols-2"><section className="flex flex-col justify-center rounded-2xl bg-secondary p-8 lg:p-12"><HeartPulse size={44} strokeWidth={1.3} className="mb-8 text-primary"/><p className="eyebrow text-primary">CareMedic secure access</p><h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight">The right information.<br/>The right people.<br/>Better care.</h1><p className="mt-6 max-w-sm text-base leading-7 text-muted-foreground">One connected workspace for clinical teams, hospital operations and patients. Access is protected by verified identity and database-enforced permissions.</p><div className="mt-10 flex items-center gap-3 text-sm font-medium text-primary"><ShieldCheck size={20}/>Your role determines your access.</div></section><section className="panel my-auto w-full max-w-lg p-7 lg:p-9"><h2 className="text-2xl font-bold">Welcome to CareMedic</h2><p className="mb-7 mt-2 text-sm leading-6 text-muted-foreground">Use your hospital or patient account to continue.</p><LoginForm/></section></div>;
}
