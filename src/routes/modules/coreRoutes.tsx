import { RouteType } from "../config";
import { Navigate } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import {
  HomePage,
  ZoneMapSelector,
  DashboardPageLayout,
  DashboardIndex,
  MaterialRecieptNoteMaster,
  CreateMaterialRecieptNote,
  EditMaterialRecieptNote,
  Groupmaster,
  Creategroupmaster,
  Editgroupmaster,
  Emailsettingmaster,
  EmailcampgianMaster,
  CreatemailcampgiontForm,
  Editcampgianmailmaster,
  EmaileventMaster,
  CreatemaileventForm,
  Editeventemail,
  CampaignTemplate,
  AddCampaignTemplate,
  EditCampaignTemplate,
  AddEmailSetting,
} from "../lazyPages";

export const coreRoutes: RouteType[] = [
  //------------- Home ----------->

  {
    path: "/home",
    state: "home",
    element: <HomePage />,
    sidebarProps: {
      displayText: "Home",
      icon: <HomeIcon />,
    },
  },
  {
    path: "/dashboard",
    state: "home",
    element: <Navigate to="/home" replace />,
  },


  //------------- Live ----------->

  {
    path: "/pickups/kuda",
    state: "home",
    element: <ZoneMapSelector />,
    sidebarProps: {
      displayText: "pickups",
      icon: <HomeIcon />,
    }
  },


  //------------- storemanagement ----------->

  {
    path: "/storemanagement",
    element: <DashboardPageLayout />,
    state: "Inventory",

    sidebarProps: {
      displayText: "Inventory",
      icon: <DashboardOutlinedIcon />
    },

    child: [
      {
        index: true,
        element: <DashboardIndex />,
        state: "Inventory.index",
      },


      // {
      //   path: "/Inventory/IndentForm",
      //   element: <IndentFormMaster/>,
      //   state: "Inventory.IndentForm",
      //   sidebarProps: {
      //     displayText: "Indent Form",
      //   }
      // },
      // {
      //   path: "/Inventory/CreateIndentForm",
      //   element: <CreateIndentForm />,
      //   state: "Inventory.CreateIndentForm",
      // },
      // {
      //   path: "/Inventory/EditIndentForm",
      //   element: <EditIndentForm />,
      //   state: "Inventory.EditIndentForm",
      // },
      {
        path: "/storemanagement/materialreceiptnote",
        element: <MaterialRecieptNoteMaster />,
        state: "Inventory.MRNForm",
        sidebarProps: {
          displayText: "Material Recpt Notes",
        }
      },
      {
        path: "/storemanagement/CreateMRN",
        element: <CreateMaterialRecieptNote />,
        state: "Inventory.CreateMRN",
      },
      {
        path: "/storemanagement/EditMRN",
        element: <EditMaterialRecieptNote />,
        state: "Inventory.EditMRN",
      },






    ]

  },

  //------------- communication ----------->
  {
    path: "/communication",
    element: <DashboardPageLayout />,
    state: "communication",
    sidebarProps: {
      displayText: "emailsystem",
      icon: <DashboardOutlinedIcon />,
    },
    child: [
      {
        path: "/communication/Group",
        element: <Groupmaster />,
        state: "emailsystem.Groupmaster",
        sidebarProps: {
          displayText: "Groupmaster",
        },
      },
      {

        path: "/communication/Creategroupmaster",
        element: <Creategroupmaster />,
        state: "communication.Creategroupmaster",
      },
      {
        path: "/communication/Editgroupmaster",
        element: <Editgroupmaster />,
        state: "communication.Editgroupmaster",

      },

      {
        path: "/communication/email/emailsettings",
        element: <Emailsettingmaster />,
        state: "email.emailMaster",
      },
      {
        path: "/communication/email/emailcampaign",
        element: <EmailcampgianMaster />,
        state: "email.emailMaster",
      },
      {
        path: "/communication/email/addcampagianmaster",
        element: <CreatemailcampgiontForm />,
        state: "email.emailMaster",
      },
      {
        path: "/communication/email/editcampagianmaster",
        element: <Editcampgianmailmaster />,
        state: "email.emailMaster",
      },
      {
        path: "/communication/email/emailevent",
        element: <EmaileventMaster />,
        state: "email.emailMaster",
      },
      {
        path: "/communication/email/addeventmaster",
        element: <CreatemaileventForm />,
        state: "email.emailMaster",
      },
      {
        path: "/communication/email/editeventnmaster",
        element: <Editeventemail />,
        state: "email.emailMaster",
      },

      {
        path: "/communication/template(sms/email)",
        element: <CampaignTemplate />,
        state: "emailsystem.CampaignTemplate",
        sidebarProps: {
          displayText: "CampaignTemplate",
        },
      },
      {

        path: "/communication/AddCampaignTemplate",
        element: <AddCampaignTemplate />,
        state: "emailsystem.AddCampaignTemplate",
      },
      {
        path: "/communication/EditCampaignTemplate",
        element: <EditCampaignTemplate />,
        state: "emailsystem.EditCampaignTemplate",

      },


    ],
  },


 //------------- emailsystem ----------->
  {
    path: "/emailsystem",
    element: <DashboardPageLayout />,
    state: "emailsystem",
    sidebarProps: {
      displayText: "emailsystem",
      icon: <DashboardOutlinedIcon />,
    },
    child: [
      {
        path: "/emailsystem/group",
        element: <Groupmaster />,
        state: "emailsystem.group",
        sidebarProps: {
          displayText: "Group master",
        },
      },
      {
        path: "/emailsystem/Creategroupmaster",
        element: <Creategroupmaster />,
        state: "emailsystem.Creategroupmaster",
      },
      {
        path: "/emailsystem/Editgroupmaster",
        element: <Editgroupmaster />,
        state: "emailsystem.Editgroupmaster",
      },

      {
        path: "/emailsystem/addemailsettings",
        element: <AddEmailSetting />,
        state: "emailsystem.emailMaster",
      },
      {
        path: "/emailsystem/emailsettings",
        element: <Emailsettingmaster />,
        state: "emailsystem.emailMaster",
      },
      {
        path: "/emailsystem/emailcampaign",
        element: <EmailcampgianMaster />,
        state: "email.emailMaster",
      },
      {
        path: "/emailsystem/addcampagianmaster",
        element: <CreatemailcampgiontForm />,
        state: "email.emailMaster",
      },
      {
        path: "/emailsystem/editcampagianmaster",
        element: <Editcampgianmailmaster />,
        state: "email.emailMaster",
      },
      {
        path: "/emailsystem/emaileventsettings",
        element: <EmaileventMaster />,
        state: "emailsystem.emaileventsettings",
      },
      {
        path: "/emailsystem/addeventmaster",
        element: <CreatemaileventForm />,
        state: "email.emailMaster",
      },
      {
        path: "/emailsystem/editeventnmaster",
        element: <Editeventemail />,
        state: "email.emailMaster",
      },

      {
        path: "/emailsystem/emailtamplate",
        element: <CampaignTemplate />,
        state: "emailsystem.emailtamplate",
        sidebarProps: {
          displayText: "CampaignTemplate",
        },
      },
      {
        path: "/emailsystem/AddCampaignTemplate",
        element: <AddCampaignTemplate />,
        state: "emailsystem.AddCampaignTemplate",
      },
      {
        path: "/emailsystem/EditCampaignTemplate",
        element: <EditCampaignTemplate />,
        state: "emailsystem.EditCampaignTemplate",
      },
    ],
  },
];
