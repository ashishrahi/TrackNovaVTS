import { RouteType } from "../config";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import {
  BillingPage,
  CompanyBrandingPage,
  DashboardPageLayout,
  SubscriptionPage,
  SupportCenterPage,
  UsageDashboardPage,
} from "../lazyPages";

export const accountRoutes: RouteType[] = [
  {
    path: "/account",
    element: <DashboardPageLayout />,
    state: "account",
    sidebarProps: {
      displayText: "Account",
      icon: <DashboardOutlinedIcon />,
    },
    child: [
      {
        path: "/account/subscription",
        element: <SubscriptionPage />,
        state: "account.subscription",
        sidebarProps: {
          displayText: "Plans & billing",
        },
      },
      {
        path: "/account/billing",
        element: <BillingPage />,
        state: "account.billing",
        sidebarProps: {
          displayText: "Billing",
        },
      },
      {
        path: "/account/usage",
        element: <UsageDashboardPage />,
        state: "account.usage",
        sidebarProps: {
          displayText: "Usage dashboard",
        },
      },
      {
        path: "/account/support",
        element: <SupportCenterPage />,
        state: "account.support",
        sidebarProps: {
          displayText: "Support center",
        },
      },
      {
        path: "/account/branding",
        element: <CompanyBrandingPage />,
        state: "account.branding",
        sidebarProps: {
          displayText: "Company branding",
          icon: <PaletteOutlinedIcon />,
        },
      },
    ],
  },
];
