import { Database, LockKeyhole, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
interface EmptyProps { title?: string; description?: string; protected?: boolean; error?: boolean }
export default function RecordEmpty({title='No live records found in database.',description='Records appear here after they are added by an authorized team member.',protected:restricted,error}:EmptyProps){
 return <div className="flex min-h-[300px] flex-col items-center justify-center px-6 py-10 text-center"><div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border bg-background">{restricted?<LockKeyhole size={25} className="text-primary"/>:error?<AlertCircle size={25} className="text-destructive"/>:<Database size={25} className="text-muted-foreground"/>}</div><h2 className="max-w-xl text-base font-semibold">{title}</h2><p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>{restricted&&<Link to="/login" className="btn-primary mt-6">Secure sign in</Link>}</div>;
}
