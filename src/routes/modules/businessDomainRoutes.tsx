import { RouteType } from "../config";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import {
  DashboardPageLayout,
  DashboardIndex,
  FuelConspWithOpening,
  FuelConspWithoughtOpening,
  FuelConsumption,
  ProbableWireTempering,
  VehiclesDetailsSummery,
  VehiclesNotMoved,
  VehicleTrack,
  Empmaster,
  EmployeeAdd,
  Editempform,
  DepartmentMaster,
  DesignationMaster,
  Institute,
  InstituteAdd,
  InstituteEdit,
  HelpCreation,
  HelpDesk,
  BrandMaster,
  FuelBalCorrection,
  FuelType,
  VehicleAudit,
  TrackingReportData,
  VehicleDetail,
  VehicleType,
  VehicleTypeInfo,
} from "../lazyPages";

export const businessDomainRoutes: RouteType[] = [
  //------------- reports ----------->
  {
    path: "/reports",
    element: <DashboardPageLayout />,
    state: "reports",
    child: [
      {
        index: true,
        element: <DashboardIndex />,
        state: "reports.index",
      },


      {
        path: "/reports/fuelconspwithopening",
        element: <FuelConspWithOpening />,
        state: "reports.fuelconspwithopening",
      },



      {
        path: "/reports/fuelconspwithoutopening",
        element: <FuelConspWithoughtOpening />,
        state: "reports.fuelconspwithoutopening",
      },


      {
        path: "/reports/fuelconsumption",
        element: <FuelConsumption />,
        state: "reports.fuelconsumption",
      },



      {
        path: "/reports/probablewiretempering",
        element: <ProbableWireTempering />,
        state: "reports.probablewiretempering",
      },


      {
        path: "/reports/vehicledetailsummary",
        element: <VehiclesDetailsSummery />,
        state: "reports.vehicledetailsummary",
      },


      {
        path: "/reports/vehiclesnotmoved",
        element: <VehiclesNotMoved />,
        state: "reports.vehiclesnotmoved",
      },


      {
        path: "/reports/vehicletrack",
        element: <VehicleTrack />,
        state: "reports.vehicletrack",
      },
    ],
  },

  //------------- employeeinfo ----------->
  {
    path: "/employeeinfo",
    element: <DashboardPageLayout />,
    state: "employeeinfo",
    sidebarProps: {
      displayText: "Employee",
      icon: <DashboardOutlinedIcon />,
    },
    child: [
      {
        index: true,
        element: <DashboardIndex />,
        state: "employeeinfo.index",
      },
      {
        path: "/employeeinfo/employee",
        element: <Empmaster />,
        state: "employeeinfo.employee",
        sidebarProps: {
          displayText: "Employee Master",
        }
      },
      {
        path: "/employeeinfo/creatempmaster",
        element: <EmployeeAdd />,
        state: "employeeinfo.creatempmaster",
      },
      {
        path: "/employeeinfo/editempmaster",
        element: <Editempform />,
        state: "employeeinfo.editempmaster",
      },

      {
        path: "/employeeinfo/department",
        element: <DepartmentMaster />,
        state: "employeeinfo.department",
      },


      {
        path: "/employeeinfo/designation",
        element: <DesignationMaster />,
        state: "employeeinfo.designation",
      },


      {
        path: "/employeeinfo/organization",
        element: <Institute />,
        state: "employeeinfo.organization",
        sidebarProps: {
          displayText: "Organization",
        }
      },
      {
        path: "/employeeinfo/organizationAdd",
        element: <InstituteAdd />,
        state: "employeeinfo.organizationAdd",
      },
      {
        path: "/employeeinfo/organizationEdit",
        element: <InstituteEdit />,
        state: "employeeinfo.organizationEdit",
      },






    ],
  },

   //------------- Help ----------->
  {
    path: "/Help",
    element: <DashboardPageLayout />,
    state: "Help",
    child: [
      {
        path: "/Help/HelpCreation",
        element: <HelpCreation />,
        state: "Help.HelpCreation",
        sidebarProps: {
          displayText: "Help Creation",
        },
      },

      {
        path: "/Help/HelpDesk",
        element: <HelpDesk />,
        state: "Help.HelpDesk",
        sidebarProps: {
          displayText: "Help Desk",
        },
      },
    ],
  },

  //------------- vehiclemanagement ----------->


  {
    path: "/vehiclemanagement",
    element: <DashboardPageLayout />,
    state: "vehiclemanagement",
    sidebarProps: {
      displayText: "Vehicle Master",
      icon: <DashboardOutlinedIcon />,
    },
    child: [
      {
        path: "/vehiclemanagement/vehiclemaster",
        element: <DashboardPageLayout />,
        state: "vehiclemaster",
        sidebarProps: {
          displayText: "Vehicle Master",
          icon: <DashboardOutlinedIcon />,
        },
        child: [
          {
            index: true,
            element: <DashboardIndex />,
            state: "vehiclemaster.index",
          },

        ],
      },
      {
        path: "/vehiclemanagement/brandmaster",
        element: <BrandMaster />,
        state: "vehiclemaster.brandmaster",
        sidebarProps: {
          displayText: "Brand Master",
        },
      },


      {
        path: "/vehiclemanagement/fuelbalcorrection",
        element: <FuelBalCorrection />,
        state: "vehiclemaster.fuelbalcorrection",
        sidebarProps: {
          displayText: "Fuel Bal Correction",
        },
      },

      {
        path: "/vehiclemanagement/fueltype",
        element: <FuelType />,
        state: "vehiclemaster.fueltype",
        sidebarProps: {
          displayText: "Fuel Type",
        },
      },



      {
        path: "/vehiclemanagement/vehicleauditinformation",
        element: <VehicleAudit />,
        state: "vehiclemaster.vehicleauditinformation",
        sidebarProps: {
          displayText: "Vehicle Audit",
        },
      },


      {
        path: "/vehiclemanagement/trackingdata",
        element: <TrackingReportData />,
        state: "vehiclemaster.trackerdata",

      },


      {
        path: "/vehiclemanagement/vehicledetail",
        element: <VehicleDetail />,
        state: "vehiclemaster.vehicledetail",
        sidebarProps: {
          displayText: "Vehicle Details",
        },
      },


      {
        path: "/vehiclemanagement/vehicletype",
        element: <VehicleType />,
        state: "vehiclemaster.vehicletype",
        sidebarProps: {
          displayText: "Vehicle Type",
        },
      },


      {
        path: "/vehiclemanagement/vehicletypeinfo",
        element: <VehicleTypeInfo />,
        state: "vehiclemaster.vehicletypeinfo",
        sidebarProps: {
          displayText: "Vehicle Type Info",
        },
      },







      {
        path: "/vehiclemanagement/vehiclecomplaints",
        element: <DashboardPageLayout />,
        state: "vehiclecomplaint",
        sidebarProps: {
          displayText: "Vehicle Complaint",
          icon: <DashboardOutlinedIcon />,
        },
        child: [
          {
            index: true,
            element: <DashboardIndex />,
            state: "vehiclecomplaint.index",
          },
          // {
          //   path: "/vehiclemanagement/vehiclecomplaints/Complaint",
          //   element: <Complaint />,
          //   state: "vehiclecomplaint.Complaint",
          //   sidebarProps: {
          //     displayText: "Complaint",
          //   },
          // },




          // {
          //   path: "/vehiclemanagement/vehiclecomplaints/JobCard",
          //   element: <JobCard />,
          //   state: "vehiclecomplaint.JobCard",
          //   sidebarProps: {
          //     displayText: "JobCard",
          //   },
          // },
          // {
          //   path: "/vehiclemanagement/vehiclecomplaints/AddJobCard",
          //   element: <AddJobCard />,
          //   state: "vehiclecomplaint.AddJobCard",
          // },
          // {
          //   path: "/vehiclemanagement/vehiclecomplaints/EditJobCard",
          //   element: <EditJobCard />,
          //   state: "vehiclecomplaint.EditJobCard",
          // },

        ],
      },
    ]
  },


  //------------- vendorinfo ----------->
  {
    path: "/vendorinfo",
    element: <DashboardPageLayout />,
    state: "vendorinfo",
    sidebarProps: {
      displayText: "Vendor Info",
      icon: <DashboardOutlinedIcon />,
    },
    child: [
      {
        index: true,
        element: <DashboardIndex />,
        state: "vendorinfo.index",
      },
      // {
      //   path: "/vendorinfo/Vendor",
      //   element: <Vendor />,
      //   state: "vendorinfo.Vendor",
      //   sidebarProps: {
      //     displayText: "Vendor",
      //   },
      // },


    ],
  },
];
