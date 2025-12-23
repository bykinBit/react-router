function joinPaths(paths: any[]) {
    return paths.join('/').replace(/\/\/+/g, '/');
}
function flattenRoutes(routes: any, branches: any = [], parentsMeta: any = [], parentsPath: string = '') {
    function flattenRoute(route: any, index: number) {
        let meta = {
            relativePath: route.path,
            route,
            childrenIndex: index
        }
        let routePath = joinPaths([parentsPath, meta.relativePath]);
        const routesMeta = parentsMeta.concat(meta);
        if (route.children && route.children.length > 0) {
            flattenRoutes(route.children, branches, routesMeta, routePath);
        }
        branches.push({ path: routePath, routesMeta });
    }
    routes.forEach((route: any, index: number) => {
        flattenRoute(route, index);
    });

    return branches;
}
export function matchRouteBranch(branch: any, pathname: any) {
    let { routesMeta } = branch;
    let matchedPathname = '/';
    let matchedParams = {};
    let matches = [];
    for (let i = 0; i < routesMeta.length; i++) {
        const meta = routesMeta[i];
        const end = i === routesMeta.length - 1;
        const remainingPathname = matchedPathname === '/' ? pathname : pathname.slice(matchedPathname.length) || '/';
        let match = matchPath({ path: meta.relativePath, end }, remainingPathname);
        if (!match) return null;
        Object.assign(matchedParams, match.params);
        let route = meta.route;
        matchedPathname = joinPaths([matchedPathname, match.pathname])
        matches.push({
            params: matchedParams,
            route,
            pathname: matchedPathname
        });
    }
    return matches;
}
export function matchRoutes(routes: any, location: any) {
    const { pathname } = location;
    let branches = flattenRoutes(routes);
    let matches = null;
    for (let i = 0; matches === null && i < branches.length; i++) {
        matches = matchRouteBranch(branches[i], pathname);
    }
    return matches;

    // let match = null;
    // for (let i = 0; match === null && i < routes.length; i++) {
    //     const route = routes[i];
    //     match = matchPath(routes[i].path, pathname);
    //     if (match) {
    //         match.route = route;
    //         return match;
    //     }
    // }
    // return match;
}
export function matchPath({ path, end }: any, pathname: any) {
    const [matcher, paramNames] = compilePath(path, end);
    let match = pathname.match(matcher);
    if (!match) return null;
    let matchedPathname = match[0];
    let captureGroups = match.slice(1);
    if (!Array.isArray(paramNames)) return;
    let params = paramNames.reduce((memo: any, paramName: any, index: number) => {
        memo[paramName] = captureGroups[index];
        return memo;
    }, {})
    return {
        params,
        pathname: matchedPathname
    }
}
function compilePath(path: any, end: boolean = true) {
    let paramNames = [];
    let regexpSource = '^' + path.replace(/\/+$/, '').replace(/^\/*/, '/').replace(/\/:(\w+)/g, (_, paramName: any) => {
        paramNames.push(paramName);
        return '/([^\\/]+)';
    }) as any;
    if (end) {
        regexpSource += '$';
    }
    let matcher = new RegExp(regexpSource);
    return [matcher, paramNames];
}