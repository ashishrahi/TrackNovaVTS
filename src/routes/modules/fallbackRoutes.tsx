import { RouteType } from "../config";
import { PageNotFound } from "../lazyPages";

export const fallbackRoutes: RouteType[] = [
    //------------- Error Routes ----------->
  {
    path: "*",
    element: <PageNotFound />,
    state: "PageNotFound",
  }
];
