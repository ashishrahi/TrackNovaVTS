import { lazy } from "react";

/* eslint-disable @typescript-eslint/naming-convention -- component names follow page files */
export const RoleMaster = lazy(() => import("../pages/UserManagementMaster/RoleMaster/RoleMaster"));
export const UserPermissionMaster = lazy(
  () => import("../pages/UserManagementMaster/UserPermissionMaster/UserPermissionMaster")
);
export const HomePage = lazy(() => import("../pages/home/HomePage"));
export const DashboardPageLayout = lazy(() => import("../pages/master/MasterPageLayout"));
export const DashboardIndex = lazy(() => import("../pages/master/MasterPageIndex"));
export const ZoneMaster = lazy(() => import("../pages/master/ZoneMaster/ZoneMaster"));
export const StateMaster = lazy(() => import("../pages/master/StateMaster/StateMaster"));
export const CountryMaster = lazy(() => import("../pages/master/CountryMaster/CountryMaster"));
export const CityMaster = lazy(() => import("../pages/master/CityMaster/CityMaster"));
export const Taxmaster = lazy(() => import("../pages/master/Taxmaster/Taxmaster"));
export const Unitmaster = lazy(() => import("../pages/master/Unitmaster/Unitmaster"));
export const MaterialRecieptNoteMaster = lazy(
  () => import("../pages/Inventory/MaterialRecieptNote/MaterialRecieptNoteMaster")
);
export const CreateMaterialRecieptNote = lazy(
  () => import("../pages/Inventory/MaterialRecieptNote/CreateMaterialRecieptNote")
);
export const EditMaterialRecieptNote = lazy(
  () => import("../pages/Inventory/MaterialRecieptNote/EditMaterialRecieptNote")
);
export const Emailsettingmaster = lazy(
  () => import("../pages/Emailsystem/Emailsetting/Emailsettingmaster")
);
export const EmailcampgianMaster = lazy(
  () => import("../pages/Emailsystem/Emailcampagian/Emailcampagianmaster")
);
export const CreatemailcampgiontForm = lazy(
  () => import("../pages/Emailsystem/Emailcampagian/Createcampgainform")
);
export const Editcampgianmailmaster = lazy(
  () => import("../pages/Emailsystem/Emailcampagian/Editcampagianmaster")
);
export const EmaileventMaster = lazy(
  () => import("../pages/Emailsystem/EmailEventSettings/EmaileventMaster")
);
export const CreatemaileventForm = lazy(
  () => import("../pages/Emailsystem/EmailEventSettings/CreatemaileventForm")
);
export const Editeventemail = lazy(
  () => import("../pages/Emailsystem/EmailEventSettings/Editeventemail")
);
export const CampaignTemplate = lazy(
  () => import("../pages/Emailsystem/CampaignTemplate/CampaignTemplate")
);
export const AddCampaignTemplate = lazy(
  () => import("../pages/Emailsystem/CampaignTemplate/AddCampaignTemplate")
);
export const EditCampaignTemplate = lazy(
  () => import("../pages/Emailsystem/CampaignTemplate/EditCampaignTemplate")
);
export const Editgroupmaster = lazy(() => import("../pages/Emailsystem/Group/Editgroupmaster"));
export const Creategroupmaster = lazy(
  () => import("../pages/Emailsystem/Group/Creategroupmaster")
);
export const Groupmaster = lazy(() => import("../pages/Emailsystem/Group/Groupmaster"));
export const Itemcategory = lazy(() => import("../pages/master/Itemcategory/Itemcategory"));
export const BinKudaghar = lazy(() => import("../pages/master/BinKudaghar/BinKudaghar"));
export const VehicleDetail = lazy(() => import("../pages/master/VehicleDetail/VehicleDetail"));
export const BrandMaster = lazy(() => import("../pages/master/BrandMaster/BrandMaster"));
export const FuelType = lazy(() => import("../pages/master/FuelType/FuelType"));
export const FuelTypeAdd = lazy(() => import("../pages/master/FuelType/FuelTypeAdd"));
export const FuelTypeEdit = lazy(() => import("../pages/master/FuelType/FuelTypeEdit"));
export const BrandMasterAdd = lazy(() => import("../pages/master/BrandMaster/BrandMasterAdd"));
export const BrandMasterEdit = lazy(() => import("../pages/master/BrandMaster/BrandMasterEdit"));
export const VehicleDetailAdd = lazy(
  () => import("../pages/master/VehicleDetail/VehicleDetailAdd")
);
export const VehicleDetailEdit = lazy(
  () => import("../pages/master/VehicleDetail/VehicleDetailEdit")
);
export const VehicleType = lazy(() => import("../pages/master/VehicleType/VehicleType"));
export const VehicleTypeAdd = lazy(() => import("../pages/master/VehicleType/VehicleTypeAdd"));
export const VehicleTypeEdit = lazy(() => import("../pages/master/VehicleType/VehicleTypeEdit"));
export const VehicleAudit = lazy(() => import("../pages/master/VehicleAudit/VehicleAudit"));
export const VehicleAuditAdd = lazy(() => import("../pages/master/VehicleAudit/VehicleAuditAdd"));
export const VehicleAuditEdit = lazy(() => import("../pages/master/VehicleAudit/VehicleAuditEdit"));
export const VehicleTypeInfo = lazy(() => import("../pages/master/VehicleTypeInfo/VehicleTypeInfo"));
export const VehicleTypeInfoAdd = lazy(
  () => import("../pages/master/VehicleTypeInfo/VehicleTypeInfoAdd")
);
export const VehicleTypeInfoEdit = lazy(
  () => import("../pages/master/VehicleTypeInfo/VehicleTypeInfoEdit")
);
export const FuelBalCorrection = lazy(
  () => import("../pages/master/FuelBalCorrection/FuelBalCorrection")
);
export const AreaWardMaster = lazy(
  () => import("../pages/master/AreaWardMaster/AreaWardMaster")
);
export const MenuMaster = lazy(() => import("../pages/master/Menu/MenuMaster"));
export const MenuMasterAdd = lazy(() => import("../pages/master/Menu/MenuMasterAdd"));
export const MenuMasterEdit = lazy(() => import("../pages/master/Menu/MenuMasterEdit"));
export const Jurisdiction = lazy(() => import("../pages/master/Jurisdiction/Jurisdiction"));
export const Empmaster = lazy(() => import("../pages/Empinfo/Employee/Empmaster"));
export const EmployeeAdd = lazy(() => import("../pages/Empinfo/Employee/Creatempform"));
export const Editempform = lazy(() => import("../pages/Empinfo/Employee/Editempform"));
export const DepartmentMaster = lazy(
  () => import("../pages/master/DepartmentMaster/DepartmentMaster")
);
export const DesignationMaster = lazy(
  () => import("../pages/master/DesignationMaster/DesignationMaster")
);
export const Institute = lazy(() => import("../pages/InstitueForm/Institute"));
export const InstituteAdd = lazy(() => import("../pages/InstitueForm/InstituteAdd"));
export const InstituteEdit = lazy(() => import("../pages/InstitueForm/InstituteEdit"));
export const HelpCreation = lazy(() => import("../pages/HelpCreation/HelpCreation"));
export const HelpDesk = lazy(() => import("../pages/HelpDesk/HelpDesk"));
export const FuelConspWithOpening = lazy(
  () => import("../pages/Reports/FuelConspWithOpening/FuelConspWithOpening")
);
export const FuelConspWithoughtOpening = lazy(
  () => import("../pages/Reports/FuelConspWithoughtOpening/FuelConspWithoughtOpening")
);
export const FuelConsumption = lazy(
  () => import("../pages/Reports/FuelConsumed/FuelConsumption")
);
export const ProbableWireTempering = lazy(
  () => import("../pages/Reports/ProbableWireTempering/ProbableWireTempering")
);
export const VehiclesDetailsSummery = lazy(
  () => import("../pages/Reports/VehiclesDetailsSummery/VehiclesDetailsSummery")
);
export const VehiclesNotMoved = lazy(
  () => import("../pages/Reports/VehiclesNotMoved/VehiclesNotMoved")
);
export const VehicleTrack = lazy(() => import("../pages/Reports/VehicleTrack/VehicleTrack"));
export const BinKudagharAdd = lazy(() => import("../pages/master/BinKudaghar/BinKudagharAdd"));
export const BinKudagharEdit = lazy(
  () => import("../pages/master/BinKudaghar/BinKudagharEdit")
);
export const TrackingReportData = lazy(
  () => import("../pages/Reports/TrackingReportData/TrackingReportData")
);
export const WardMaster = lazy(() => import("../pages/master/WardMaster/WardMaster"));
export const PageNotFound = lazy(() => import("../pages/PageNotFound/PageNotFound"));
export const AddEmailSetting = lazy(
  () => import("../pages/Emailsystem/Emailsetting/AddEmailSetting")
);
export const ZoneMapSelector = lazy(
  () => import("../components/ZoneMapSelector/ZoneMapSelector")
);
export const SubscriptionPage = lazy(() => import("../pages/account/SubscriptionPage"));
export const BillingPage = lazy(() => import("../pages/account/BillingPage"));
export const UsageDashboardPage = lazy(() => import("../pages/account/UsageDashboardPage"));
export const SupportCenterPage = lazy(() => import("../pages/account/SupportCenterPage"));
export const CompanyBrandingPage = lazy(() => import("../pages/account/CompanyBrandingPage"));
export const SuperAdminImpersonationPage = lazy(
  () => import("../pages/admin/SuperAdminImpersonationPage")
);
export const RevenueDashboardPage = lazy(() => import("../pages/admin/RevenueDashboardPage"));

/* Public marketing (lazy for faster initial auth shell when not on marketing pages) */
export const HomeLandingPage = lazy(() => import("../pages/public/HomeLandingPage"));
export const PublicPricingPage = lazy(() => import("../pages/public/PricingPage"));
export const PublicFeaturesPage = lazy(() => import("../pages/public/FeaturesPage"));
export const PublicAboutPage = lazy(() => import("../pages/public/AboutPage"));
export const PublicContactPage = lazy(() => import("../pages/public/ContactPage"));
export const PublicDemoPage = lazy(() => import("../pages/public/DemoPage"));
