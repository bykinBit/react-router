import React from "react";

export interface RouteContextType {
    outlet: React.ReactNode;
    matches: any[];
}

export const LocationContext = React.createContext<any>(null);
export const NavigatorContext = React.createContext<any>(null);
export const RouteContext = React.createContext<RouteContextType>({
    outlet: null,
    matches: []
});