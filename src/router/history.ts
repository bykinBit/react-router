const Action={
    Pop:'POP',
    Push:'PUSH'
}
let action=Action.Pop;
let PopStateEventType='popstate'
export function createBrowserHistory(){
    function getBrowerLocation(window:any,globalHistory:any){
        const {pathname}=window.location;
        const state=globalHistory.state||{};
        return {pathname,state:state.usr}
    }
    function createHref(to:any){
        return to;
    }
    return getUrlBasedHistory(getBrowerLocation,createHref);
}

export function createHashHistory(){
    if(!window.location.hash){
        window.location.hash='/';
    }
    function getHashLocation(window:any,globalHistory:any){
        const pathname=window.location.hash.substr(1);
        const state=globalHistory.state||{};
        return {pathname,state:state.usr}
    }
    function createHashHref(to:any){
        let url=window.location.href;
        let hashIndex=url.indexOf('#');
        let href=hashIndex===-1?url:url.slice(0,hashIndex);
        return href+'#'+to;
    }
    return getUrlBasedHistory(getHashLocation,createHashHref);
}
function getUrlBasedHistory(getLocation:any,createHref:any){
    const globalHistory=window.history;
    let listener=null;
    let index=getIndex();
    if(index===null){
        index=0;
        globalHistory.replaceState({
            usr:globalHistory.state,
            idx:index
        },'')
    }
    function getIndex(){
        let state=globalHistory.state||{idx:null};
        return state.idx;
    }
    function handlePop(){
        action=Action.Pop;
        const nextIndex=getIndex();
        index=nextIndex;
        if(listener){
            listener({location:history.location});
        }
    }
    function push(to:any,state:any){
        action=Action.Push;
        index=getIndex()+1;
        const url=createHref(to);
        globalHistory.pushState({idx:index,usr:state},'',url);
        if(listener){
            listener({location:history.location});
        }
    }
    let history={
        get action(){
            return action;
        },
        get location(){
            return getLocation(window,globalHistory);
        },
        push,
        listen(fn:any){
            window.addEventListener(PopStateEventType,handlePop);
            listener=fn;
            return ()=>{
                window.removeEventListener(PopStateEventType,handlePop);
                listener=null;
            }
        },
        go(n:number){
            return globalHistory.go(n);
        }
    }
    return history;
}