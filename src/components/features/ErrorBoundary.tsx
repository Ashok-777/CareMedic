import { Component, type ReactNode, type ErrorInfo } from 'react';
interface Props { children: ReactNode }
interface State { failed: boolean }
export default class ErrorBoundary extends Component<Props,State>{
 state:State={failed:false};
 static getDerivedStateFromError():State{return{failed:true};}
 componentDidCatch(error:Error,info:ErrorInfo){console.error('CareMedic interface failure',error.message,info.componentStack);}
 render(){if(this.state.failed)return <div role="alert" className="panel m-8 p-8"><h1 className="text-xl font-bold">The workspace could not be displayed.</h1><p className="mt-3 text-sm text-muted-foreground">No medical data has been substituted. Reload the page to reconnect, or contact your hospital administrator.</p><button onClick={()=>window.location.reload()} className="btn-secondary mt-6">Reload workspace</button></div>;return this.props.children;}
}
