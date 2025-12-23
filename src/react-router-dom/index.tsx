import React from 'react';
import { Router, useNavigate } from '../react-router';
import { createBrowserHistory, createHashHistory } from '../router'
export {Routes,Route,useNavigate,Outlet} from '../react-router'
export function BrowserRouter({ children }: { children: React.ReactNode }) {
    const historyRef = React.useRef<ReturnType<typeof createBrowserHistory> | null>(null);
    if (historyRef.current === null) {
        historyRef.current = createBrowserHistory();
    }
    let history = historyRef.current;
    let [state, setState] = React.useState({
        action: history.action,
        location: history.location
    });
    React.useLayoutEffect(() => history.listen(setState), [history]);
    return (
        <Router
            children={children}
            location={state.location}
            navigator={history}
        />
    );
}
export function HashRouter({ children }: { children: React.ReactNode }) {
    const historyRef = React.useRef<ReturnType<typeof createHashHistory> | null>(null);
    if (historyRef.current === null) {
        historyRef.current = createHashHistory();
    }
    let history = historyRef.current;
    let [state, setState] = React.useState({
        action: history.action,
        location: history.location
    });
    React.useLayoutEffect(() => history.listen(setState), [history]);
    return (
        <Router
            children={children}
            location={state.location}
            navigator={history}
        />
    );
}
export const Link=function(props:any){
    const {to,state,...rest}=props;
    const navigate=useNavigate();
    const handleClick=(event:any)=>{
        event.preventDefault();
        navigate(to,state);
    }
    return (
        <a {...rest} onClick={handleClick}/>
    )
}