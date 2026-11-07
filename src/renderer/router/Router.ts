class Router{
    private static routes: Record<string, Element>={};
    private static routerElement: HTMLDivElement=document.createElement("div");

    public static createRoute(name: string, component: Element): void{
        Router.routes[name]=component;
    }

    public static removeRoute(name: string): void | Error{
        const route=Router.routes[name];
        if(route==null){
            throw new Error("route not found");
        }
        delete Router.routes[name];
    }

    public static gotoLink(name: string): void{
        const route=Router.routes[name];
        if(route==null){
            throw new Error("route not found");
        }
        Router.routerElement.replaceChildren(route);
    }

    public static getRouterElement(): HTMLDivElement{
        return Router.routerElement;
    }
};

export default Router;