import React from "react";
import { useOutlet, useRoutes } from './hooks'
import { LocationContext, NavigatorContext } from "./context";
export function Router({ children, location, navigator }: { children: React.ReactNode, location: any, navigator: any }) {
    return (
        <NavigatorContext.Provider value={{navigator}}>
            <LocationContext.Provider value={{location}}>
                {children}
            </LocationContext.Provider>
        </NavigatorContext.Provider>
    );
}
type RoutesArg = { children: any }
export function Routes({ children }: RoutesArg) {
    const routes = createRoutesFromChildren(children);
    return useRoutes(routes);

}
function createRoutesFromChildren(children: any) {
    const routes = [] as any[];
    React.Children.forEach(children, (child: any) => {
        let route: any = {
            path: child.props.path,
            element: child.props.element
        };
        if (child.props.children) {
            route.children = createRoutesFromChildren(child.props.children);
        }
        routes.push(route);
    });
    return routes;
}
type RouteProps = {
    path: string;
    element: React.ReactElement;
    children?: React.ReactNode;
}

export function Route({ path: _path, element: _element, children: _children }: RouteProps): null {
    return null;
}

export function Outlet(){
    return useOutlet();
}

