import Router from "./router/Router.js";
import * as routes from "./router/routes.js"
document.getElementById("root")?.appendChild(Router.getRouterElement());
Router.gotoLink("app");