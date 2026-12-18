import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { LockKeyhole, ArrowRight, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/api';
const schema=z.object({email:z.string().email('Enter a valid email address.'),password:z.string().min(6,'Use at least 6 characters.'),otp:z.string().optional()});
type Values=z.infer<typeof schema>;
export default function LoginForm(){
 const [mode,setMode]=useState<'login'|'register'|'verify'>('login'); const [busy,setBusy]=useState(false); const [message,setMessage]=useState('');
 const {register,handleSubmit,formState:{errors},getValues}=useForm<Values>({resolver:zodResolver(schema)});
 const fail=(text:string)=>{setMessage(text);toast.error(text);setBusy(false);};
 const submit=async(values:Values)=>{
  setBusy(true);setMessage('');
  if(mode==='login'){const {error}=await supabase.auth.signInWithPassword({email:values.email,password:values.password});if(error){fail(error.message);return;}toast.success('Signed in securely.');setBusy(false);return;}
  if(mode==='register'){const {error}=await supabase.auth.signInWithOtp({email:values.email,options:{shouldCreateUser:true}});if(error){fail(error.message);return;}setMode('verify');toast.success('Verification code sent to your email.');setBusy(false);return;}
  if(!/^\d{4}$/.test(values.otp||'')){fail('Enter the four-digit code from your email.');return;}
  const {error}=await supabase.auth.verifyOtp({email:values.email,token:values.otp!,type:'email'});if(error){fail(error.message);return;}
  const {error:passwordError}=await supabase.auth.updateUser({password:values.password});if(passwordError){fail('Email verified, but the password could not be saved. Use password recovery to finish setup.');return;}toast.success('Email verified and password saved.');setBusy(false);
 };
 return <form onSubmit={handleSubmit(submit)} className="space-y-5"><div className="flex rounded-lg bg-background p-1">{(['login','register'] as const).map(m=><button key={m} type="button" disabled={busy||mode==='verify'} onClick={()=>{setMode(m);setMessage('');}} className={`btn flex-1 text-xs ${mode===m?'bg-card shadow-sm':'text-muted-foreground'}`}>{m==='login'?'Sign in':'Create patient account'}</button>)}</div><div><label htmlFor="email" className="label">Email address</label><input id="email" type="email" autoComplete="email" readOnly={mode==='verify'} className="field" {...register('email')}/>{errors.email&&<p className="mt-2 text-xs text-destructive">{errors.email.message}</p>}</div><div><label htmlFor="password" className="label">{mode==='login'?'Password':'Set your password'}</label><input id="password" type="password" autoComplete={mode==='login'?'current-password':'new-password'} readOnly={mode==='verify'} className="field" {...register('password')}/>{errors.password&&<p className="mt-2 text-xs text-destructive">{errors.password.message}</p>}</div>{mode==='verify'&&<div><label htmlFor="otp" className="label">Email verification code</label><input id="otp" inputMode="numeric" maxLength={4} autoComplete="one-time-code" className="field" {...register('otp')}/><p className="mt-2 text-xs text-muted-foreground">Enter the four-digit code sent to {getValues('email')}.</p></div>}{message&&<p role="alert" className="flex gap-2 text-sm text-destructive"><AlertCircle size={16} className="shrink-0"/>{message}</p>}<button disabled={busy} type="submit" className="btn-primary w-full"><LockKeyhole size={16}/>{busy?'Please wait…':mode==='login'?'Sign in securely':mode==='register'?'Send verification code':'Verify & complete registration'}<ArrowRight size={16}/></button><p className="text-center text-xs leading-6 text-muted-foreground">New accounts receive patient access only.<br/>Staff roles must be assigned by your hospital administrator.</p></form>;
}
