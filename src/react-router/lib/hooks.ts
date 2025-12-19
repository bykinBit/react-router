import React from "react";
import { LocationContext, NavigatorContext } from "./context";
import { matchRoutes } from "../../router";

export function useLocation() {
    const { location } = React.useContext(LocationContext);
    console.log(location);
    return location;
}
export function useRoutes(routes: any) {
    const location = useLocation();
    const { pathname } = location;
    let match = matchRoutes(routes, { pathname });
    return match.route.element;
}

export function useNavigate() {
    const { navigator } = React.useContext(NavigatorContext);
    let navigate = React.useCallback((to: any, state: any) => {
        navigator.push(to, state);
    }, [navigator]);
    return navigate;
}