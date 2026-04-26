import { ReactNode, Suspense } from "react";
import { Route } from "react-router-dom";
import PageWrapper from "../components/layout/PageWrapper";
import appRoutes from "./appRoutes";
import { RouteType } from "./config";
import Loading from "../components/Loading/Loading";

const generateRoute = (routes: RouteType[]): ReactNode => {
  return routes.map((route, index) => (
  
    route.index ? (
      <Route
        index
        path={route.path}
        element={<PageWrapper state={route.state}>
          <Suspense fallback={<Loading />}>{route.element}</Suspense>
        </PageWrapper>}
        key={index}
      />
    ) : (
      <Route
        path={route.path}
        element={
          <PageWrapper state={route.child ? undefined : route.state}>
            <Suspense fallback={<Loading />}>{route.element}</Suspense>
          </PageWrapper>
        }
        key={index}
      >
        {route.child && (
          generateRoute(route.child)
        )}
      </Route>
    )
  ));
};

export const routes: ReactNode = generateRoute(appRoutes);