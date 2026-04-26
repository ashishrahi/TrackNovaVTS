import { RouteType } from "./config";
import { accountRoutes } from "./modules/accountRoutes";
import { adminRoutes } from "./modules/adminRoutes";
import { businessDomainRoutes } from "./modules/businessDomainRoutes";
import { coreRoutes } from "./modules/coreRoutes";
import { fallbackRoutes } from "./modules/fallbackRoutes";

const appRoutes: RouteType[] = [
  ...coreRoutes,
  ...accountRoutes,
  ...businessDomainRoutes,
  ...adminRoutes,
  ...fallbackRoutes,
];

export default appRoutes;
