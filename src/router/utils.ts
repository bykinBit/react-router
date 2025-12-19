export function matchRoutes(routes: any, location: any) {
    const { pathname } = location;
    let match = null;
    for (let i = 0; match === null && i < routes.length; i++) {
        const route = routes[i];
        match = matchPath(routes[i].path, pathname);
        if (match) {
            match.route = route;
            return match;
        }
    }
    return match;
}
export function matchPath(path: any, pathname: any) {
    const [matcher, paramNames] = compilePath(path);
    let match = pathname.match(matcher);
    if (!match) return null;
    let captureGroups = match.slice(1);
    if (!Array.isArray(paramNames)) return;
    let params = paramNames.reduce((memo: any, paramName: any, index: number) => {
        memo[paramName] = captureGroups[index];
        return memo;
    },{})
    return {
        params
    }
}
function compilePath(path: any, end: boolean = true) {
    let paramNames = [];
    let regexpSource = '^' + path.replace(/\/:(\w+)/g, (_, paramName: any) => {
        paramNames.push(paramName);
        return '/([^\\/]+)';
    }) as any;
    if (end) {
        regexpSource += '$';
    }
    let matcher = new RegExp(regexpSource);
    return [matcher, paramNames];
}