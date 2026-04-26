import { RouteType } from "../config";
import RoleRoute from "../../components/protected-routes/RoleRoute";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import {
  DashboardPageLayout,
  DashboardIndex,
  MenuMaster,
  MenuMasterAdd,
  MenuMasterEdit,
  ZoneMaster,
  CountryMaster,
  CityMaster,
  StateMaster,
  Itemcategory,
  BinKudaghar,
  BinKudagharAdd,
  BinKudagharEdit,
  Taxmaster,
  Unitmaster,
  VehicleDetail,
  VehicleDetailAdd,
  VehicleDetailEdit,
  BrandMaster,
  BrandMasterAdd,
  BrandMasterEdit,
  FuelType,
  FuelTypeAdd,
  FuelTypeEdit,
  VehicleType,
  VehicleTypeAdd,
  VehicleTypeEdit,
  AreaWardMaster,
  VehicleAudit,
  VehicleAuditAdd,
  VehicleAuditEdit,
  VehicleTypeInfo,
  VehicleTypeInfoAdd,
  VehicleTypeInfoEdit,
  FuelBalCorrection,
  RoleMaster,
  Jurisdiction,
  UserPermissionMaster,
  SuperAdminImpersonationPage,
  RevenueDashboardPage,
} from "../lazyPages";

export const adminRoutes: RouteType[] = [
  //------------- Admin ----------->
  {
    path: "/Admin",
    element: (
      <RoleRoute allowedRoles={["SuperAdmin"]} fallbackTo="/home">
        <DashboardPageLayout />
      </RoleRoute>
    ),
    state: "Admin",
    sidebarProps: {
      displayText: "Admin",
      icon: <DashboardOutlinedIcon />,
    },
    child: [
      {
        index: true,
        element: <DashboardIndex />,
        state: "Admin.index",
      },
      {
        path: "/Admin/menucreate",
        element: <MenuMaster />,
        state: "Admin.menucreate",
        sidebarProps: {
          displayText: "Menu Master",
        },
      },


      {
        path: "/Admin/MenuMasterAdd",
        element: <MenuMasterAdd />,
        state: "masters.MenuMasterAdd",
      },

      {
        path: "/Admin/MenuMasterEdit",
        element: <MenuMasterEdit />,
        state: "masters.MenuMasterEdit",
      },





      {
        path: "/Admin/masters",
        element: <DashboardPageLayout />,
        state: "masters",
        sidebarProps: {
          displayText: "Master",
          icon: <DashboardOutlinedIcon />,
        },
        child: [
          {
            index: true,
            element: <DashboardIndex />,
            state: "master.index",
          },

          {
            path: "/Admin/masters/zone",
            element: <ZoneMaster />,
            state: "masters.ZoneMaster",
            sidebarProps: {
              displayText: "Zone zone",
            },
          },
          {
            path: "/Admin/masters/Country",
            element: <CountryMaster />,
            state: "masters.CountryMaster",
            sidebarProps: {
              displayText: "Country",
            },
          },

          {
            path: "/Admin/masters/city",
            element: <CityMaster />,
            state: "masters.CityMaster",
            sidebarProps: {
              displayText: "District",
            },
          },
          {
            path: "/Admin/masters/State",
            element: <StateMaster />,
            state: "masters.StateMaster",
            sidebarProps: {
              displayText: "State",
            },
          },

          


          {
            path: "/Admin/masters/category",
            element: <Itemcategory />,
            state: "masters.category",
          },

          {
            path: "/Admin/masters/stockbin",
            element: <BinKudaghar />,
            state: "masters.stockbin",
            sidebarProps: {
              displayText: "Stock Bin",
            },
          },


          {
            path: "/Admin/masters/BinKudagharAdd",
            element: <BinKudagharAdd />,
            state: "masters.BinKudagharAdd",

          },



          {
            path: "/Admin/masters/BinKudagharEdit",
            element: <BinKudagharEdit />,
            state: "masters.BinKudagharEdit",

          },



          {
            path: "/Admin/masters/Tax",
            element: <Taxmaster />,
            state: "masters.Taxmaster",
            sidebarProps: {
              displayText: "Tax master",
            },
          },
          {
            path: "/Admin/masters/Unit",
            element: <Unitmaster />,
            state: "masters.Unitmaster",
            sidebarProps: {
              displayText: "Unit master",
            },
          },

          {
            path: "/Admin/masters/VehicleDetail",
            element: <VehicleDetail />,
            state: "masters.VehicleDetail",
            sidebarProps: {
              displayText: "Vehicle Detail",
            },
          },


          {
            path: "/Admin/masters/VehicleDetailAdd",
            element: <VehicleDetailAdd />,
            state: "masters.VehicleDetailAdd",

          },

          {
            path: "/Admin/masters/VehicleDetailEdit",
            element: <VehicleDetailEdit />,
            state: "masters.VehicleDetailEdit",

          },




          {
            path: "/Admin/masters/BrandMaster",
            element: <BrandMaster />,
            state: "masters.BrandMaster",
            sidebarProps: {
              displayText: "Brand Master",
            },
          },


          {
            path: "/Admin/masters/BrandMasterAdd",
            element: <BrandMasterAdd />,
            state: "masters.BrandMasterAdd",

          },

          {
            path: "/Admin/masters/BrandMasterEdit",
            element: <BrandMasterEdit />,
            state: "masters.BrandMasterEdit",

          },


          {
            path: "/Admin/masters/menumaster",
            element: <MenuMaster />,
            state: "masters.menucreate",

          },






          {
            path: "/Admin/masters/FuelType",
            element: <FuelType />,
            state: "masters.FuelType",
            sidebarProps: {
              displayText: "Fuel Type",
            },
          },


          {
            path: "/Admin/masters/FuelTypeAdd",
            element: <FuelTypeAdd />,
            state: "masters.FuelTypeAdd",

          },

          {
            path: "/Admin/masters/FuelTypeEdit",
            element: <FuelTypeEdit />,
            state: "masters.FuelTypeEdit",

          },




          {
            path: "/Admin/masters/VehicleType",
            element: <VehicleType />,
            state: "masters.VehicleType",
            sidebarProps: {
              displayText: "Vehicle Type",
            },
          },


          {
            path: "/Admin/masters/VehicleTypeAdd",
            element: <VehicleTypeAdd />,
            state: "masters.VehicleTypeAdd",

          },

          {
            path: "/Admin/masters/VehicleTypeEdit",
            element: <VehicleTypeEdit />,
            state: "masters.VehicleTypeEdit",

          },


          {
            path: "/Admin/masters/ward",
            element: <AreaWardMaster />,
            state: "masters.ward",

          },




          {
            path: "/Admin/masters/VehicleAudit",
            element: <VehicleAudit />,
            state: "masters.VehicleAudit",
            sidebarProps: {
              displayText: "Vehicle Audit",
            },
          },


          {
            path: "/Admin/masters/VehicleAuditAdd",
            element: <VehicleAuditAdd />,
            state: "masters.VehicleAuditAdd",

          },

          {
            path: "/Admin/masters/VehicleAuditEdit",
            element: <VehicleAuditEdit />,
            state: "masters.VehicleAuditEdit",

          },




          {
            path: "/Admin/masters/VehicleTypeInfo",
            element: <VehicleTypeInfo />,
            state: "masters.VehicleTypeInfo",
            sidebarProps: {
              displayText: "Vehicle Type Info",
            },
          },


          {
            path: "/Admin/masters/VehicleTypeInfoAdd",
            element: <VehicleTypeInfoAdd />,
            state: "masters.VehicleTypeInfoAdd",

          },

          {
            path: "/Admin/masters/VehicleTypeInfoEdit",
            element: <VehicleTypeInfoEdit />,
            state: "masters.VehicleTypeInfoEdit",

          },





          {
            path: "/Admin/masters/FuelBalCorrection",
            element: <FuelBalCorrection />,
            state: "masters.FuelBalCorrection",

          },

          {
            path: "/Admin/masters/area/ward",
            element: <AreaWardMaster />,
            state: "masters.AreaWardMaster",

          },

        ],

      },
      {
        path: "/Admin/security",
        element: <DashboardPageLayout />,
        state: "security",
        sidebarProps: {
          displayText: "Security",
          icon: <DashboardOutlinedIcon />,
        },
        child: [
          {
            index: true,
            element: <DashboardIndex />,
            state: "security.index",
          },

          {
            path: "/Admin/security/Roles",
            element: <RoleMaster />,
            state: "security.RoleMaster",
            sidebarProps: {
              displayText: "Role Master",
            }
          },

          {
            path: "/Admin/security/juridictionwisefilestore",
            element: <Jurisdiction />,
            state: "security.juridictionwisefilestore",
            sidebarProps: {
              displayText: "Jurisdiction",
            }
          },

        ],
      },
      {
        path: "/Admin/security/userpermission",
        element: <UserPermissionMaster />,
        state: "UserManagement.UserPermissionMaster",
        sidebarProps: {
          displayText: "User Permission",
        }
      },
      {
        path: "/Admin/impersonation",
        element: <SuperAdminImpersonationPage />,
        state: "Admin.impersonation",
        sidebarProps: {
          displayText: "Impersonation",
        },
      },
      {
        path: "/Admin/revenue-dashboard",
        element: <RevenueDashboardPage />,
        state: "Admin.revenueDashboard",
        sidebarProps: {
          displayText: "Revenue Dashboard",
        },
      },



    ]
  },
];
