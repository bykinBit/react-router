import React from "react";
import { LocationContext, NavigatorContext, RouteContext } from "./context";
import { matchRoutes } from "../../router";

export function useLocation() {
    const { location } = React.useContext(LocationContext);
    return location;
}
export function useRoutes(routes: any) {
    const location = useLocation();
    const { pathname } = location;
    let matches = matchRoutes(routes, { pathname });
    console.log(matches);
    if (matches) {
        return renderMatches(matches);
    }
}
export function renderMatches(matches: any) {
    return matches.reduceRight((outlet: any, match: any, index: number) => {
        const matcheList = matches.slice(0, index + 1);
        return (
            <RouteContext.Provider value={{ outlet, matches: matcheList }}>
                {match.route.element}
            </RouteContext.Provider>
        );
}, null);
}

export function useNavigate() {
    const { navigator } = React.useContext(NavigatorContext);
    let navigate = React.useCallback((to: any, state?: any) => {
        navigator.push(to, state);
    }, [navigator]);
    return navigate;
}
export function useParams() {
    const {matches}=React.useContext(RouteContext);
    const routeMatch=matches[matches.length-1];
    return routeMatch?.params||{};
}
export function useOutlet() {
    const {outlet}=React.useContext(RouteContext);
    return outlet;
}