// import React, { useEffect, useState } from "react";
// import { GridColDef } from "@mui/x-data-grid";
// import api from "../../../utils/Url";
// import Card from "@mui/material/Card";
// import {
//   Box,
//   Divider,
//   Stack,
//   Grid,
//   Typography,
//   Input,
//   TextField,
// } from "@mui/material";
// import EditIcon from "@mui/icons-material/Edit";
// import Switch from "@mui/material/Switch";
// import { useNavigate, useLocation } from "react-router-dom";
// import Chip from "@mui/material/Chip";
// import { useTranslation } from "react-i18next";
// import Paper from "@mui/material/Paper";
// import { toast } from "react-toastify";
// import ToastApp from "../../../ToastApp";
// import DeleteIcon from "@mui/icons-material/Delete";
// import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
// import CircularProgress from "@mui/material/CircularProgress";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import { getId } from "../../../utils/Constant";
// import ButtonWithLoader from "../../../utils/ButtonWithLoader";
// import CustomLabel from "../../../CustomLable";
// import Languages from "../../../Languages";
// import { Language } from "react-transliterate";
// import "react-transliterate/dist/index.css";
// import TranslateTextField from "../../../TranslateTextField";
// // import CustomDataGrids from "../../../utils/CustomDataGrids";
// import CustomDataGrid from "../../../utils/CustomDatagrid";

// interface MenuPermission {
//   isAdd: boolean;
//   isEdit: boolean;
//   isPrint: boolean;
//   isDel: boolean;
// }

// export default function Emailsettingmaster() {
//   const Userid = getId();
//   const [editId, setEditId] = useState(-1);
//   const [emails, setemails] = useState([]);
//   const [columns, setColumns] = useState<any>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const location = useLocation();
  
//   const [permissionData, setPermissionData] = useState<MenuPermission>({
//     isAdd: false,
//     isEdit: false,
//     isPrint: false,
//     isDel: false,
//   });


//   const { t } = useTranslation();

//   useEffect(() => {
   
//     fetchemailsData();
//   }, []);
  

//   const handleConversionChange = (params: any, text: string) => {
//    // formik.setFieldValue(params, text);
//   };

//   const handleSwitchChange = (
//     event: React.ChangeEvent<HTMLInputElement>,
//     value: any
//   ) => {
   
//   };

  
//   const fetchemailsData = async () => {
//     try {
//       const collectData = {
//         "orderby": "",
//         "pageNo": 0,
//         "pageSize": 0,
//         "intnotnullvalue1": 0,
//         "userId": "",
      
//         "str1": "",
//         "str2": "",
//         "str3": "",
//         "str4": "",
//         "str5": "",
//         "intvalue1": 0,
//         "intvalue2": 0,
//         "intvalue3": 0,
//         "intvalue4": 0,
//         "intnotnullvalue2": 0,
//         "intnotnullvalue3": 0,
//         "dec1": 0,
//         "dec2": 0,
//         "dec3": 0,
//         "dec4": 0,
//         "flag": true,
//         "data": "",
//         "success": true,
//         "error": "",
//         "selectPerindex": 0,
//         "show": true
//       };
//       const response = await api.post(`Comm/GetAllEmailSetting`, collectData);
//       const data = response.data.data;
//       console.log("🚀 ~ fetchemailsData ~ response.data.data:", response.data.data)
//       const emailsWithIds = data.map((emails: any, index: any) => ({
//         ...emails,
//         serialNo: index + 1,
//         id: emails.id,
//       }));
//       setemails(emailsWithIds);
//       setIsLoading(false);

//       if (data.length > 0) {
//         const columns: GridColDef[] = [
//           {
//             field: "actions",
//             // headerClassName: "MuiDataGrid-colCell",
//             headerName: t("text.Action"),
//             width: 150,

//             renderCell: (params) => {
//               return [
//                 <Stack
//                   spacing={1}
//                   direction="row"
//                   sx={{ alignItems: "center", marginTop: "5px" }}
//                 >
               
//                   <Switch
//                     checked={Boolean(params.row.isActive)}
//                     style={{
//                       color: params.row.isActive ? "green" : "#FE0000",
//                     }}
//                     onChange={(value: any) =>
//                       handleSwitchChange(value, params.row)
//                     }
//                     inputProps={{
//                       "aria-label": "Toggle Switch",
//                     }}
//                   />
//                 </Stack>,
//               ];
//             },
//           },

//           {
//             field: "serialNo",
//             headerName: t("text.SrNo"),
//             flex: 1,
//             // headerClassName: "MuiDataGrid-colCell",
//           },
//           {
//             field: "name",
//             headerName: t("text.name"),
//             flex: 1,
//             // headerClassName: "MuiDataGrid-colCell",
//           },
//           {
//             field: "email",
//             headerName: t("text.email12"),
//             flex: 1,
//             // headerClassName: "MuiDataGrid-colCell",
//           },
//           {
//             field: "isActive",
//             headerName: t("text.isActive12"),
//             flex: 1,
//             headerClassName: "MuiDataGrid-colCell",
//             renderCell: (params) => [
//               <Stack direction="row" spacing={1}>
//                 {params.row.isActive ? (
//                   <Chip
//                     label={t("text.Active")}
//                     color="success"
//                     style={{ fontSize: "14px" }}
//                   />
//                 ) : (
//                   <Chip
//                     label={t("text.InActive")}
//                     color="error"
//                     style={{ fontSize: "14px" }}
//                   />
//                 )}
//               </Stack>,
//             ],
//           },
//         ];
//         setColumns(columns as any);
//       }
//     } catch (error) {
//       console.error("Error fetching data:", error);
//     }
//   };

//   const adjustedColumns = columns.map((column: any) => ({
//     ...column,
//   }));

  

//   const handleSubmitWrapper = async() => {
//     // await formik.handleSubmit();
//   };

//   return (
//     <>
//       <Card
//         style={{
//           width: "100%",
//           backgroundColor: "lightgreen",
//           border: ".5px solid #2B4593",
//           marginTop: "3vh",
//         }}
//       >
//         <Paper
//           sx={{
//             width: "100%",
//             overflow: "hidden",
//             // backgroundColor:"lightseagreen"
//           }}
//           style={{ padding: "10px" }}
//         >
//           <ConfirmDialog />

//           <Grid item xs={12} container spacing={1}>
//             <Grid item lg={10} md={10} xs={12}>
//               <Typography
//                 gutterBottom
//                 variant="h5"
//                 component="div"
//                 sx={{ padding: "20px" }}
//                 align="left"
//               >
//                 {t("text.Emailsettingmaster")}
//               </Typography>
//             </Grid>

//           </Grid>

//           <Divider />

//           <Box height={10} />
         

//           {isLoading ? (
//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//               }}
//             >
//               <CircularProgress />
//             </div>
//           ) : (
//             <CustomDataGrid
//               isLoading={isLoading}
//               rows={emails}
//               columns={adjustedColumns}
//               pageSizeOptions={[5, 10, 25, 50, 100]}
//               initialPageSize={5}
//             />
//           )}
//         </Paper>
//       </Card>
//       <ToastApp />
//     </>
//   );
// };



import React, { useEffect, useState } from "react";
import { GridColDef } from "@mui/x-data-grid";
import api from "../../../utils/Url";
import Card from "@mui/material/Card";
import {
  Box,
  Divider,
  Stack,
  Grid,
  Typography,
  Input,
  TextField,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import Switch from "@mui/material/Switch";
import { useNavigate, useLocation } from "react-router-dom";
import Chip from "@mui/material/Chip";
import { useTranslation } from "react-i18next";
import Paper from "@mui/material/Paper";
import { toast } from "react-toastify";
import ToastApp from "../../../ToastApp";
import DeleteIcon from "@mui/icons-material/Delete";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import CircularProgress from "@mui/material/CircularProgress";
import { useFormik } from "formik";
import * as Yup from "yup";
import { getId } from "../../../utils/Constant";
import ButtonWithLoader from "../../../utils/ButtonWithLoader";
import CustomLabel from "../../../CustomLable";
import Languages from "../../../Languages";
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../../TranslateTextField";
// import CustomDataGrids from "../../../utils/CustomDataGrids";
import CustomDataGrid from "../../../utils/CustomDatagrid";
import DataGrids from "../../../utils/Datagrids";

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

export default function ZoneMaster() {
  const Userid = getId();
  const [editId, setEditId] = useState(-1);
  const [zones, setZones] = useState([]);
  const [columns, setColumns] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  const [lang, setLang] = useState<Language>("en");
  const [permissionData, setPermissionData] = useState<MenuPermission>({
    isAdd: false,
    isEdit: false,
    isPrint: false,
    isDel: false,
  });


  const { t } = useTranslation();

  useEffect(() => {
   
    fetchZonesData();
  }, []);
  // }, [isLoading]);

  const handleConversionChange = (params: any, text: string) => {
    formik.setFieldValue(params, text);
  };

  const handleSwitchChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    value: any
  ) => {
    // console.log("value:",value)
    const collectData = {
      
      "id": value?.id,
      "name": value?.name,
      "email": value?.email,
      "password": value?.password,
      "host": value?.host,
      "port": 0,
      "isTls": true,
      "isSSl": true,
      
      "srno": 0,
      "isActive": event.target.checked,
      // user_ID: Userid,
      // sortOrder: value.sortOrder,
    };
    // console.log("collect Data addUpdate", collectData)
    api.post(`Comm/UpsertEmailSetting`, collectData).then((response) => {
      if (response.data.status==1) {
        toast.success(response.data.message);
        fetchZonesData();
        
      } else {
        toast.error(response.data.message);
      }
    });
  };

  const routeChangeEdit = (row: any) => {
    // console.log(row);
    formik.setFieldValue("id", row.id);
    formik.setFieldValue("name", row.name);
    formik.setFieldValue("email", row.email);
    formik.setFieldValue("isActive", row.isActive);
    setEditId(row.id);
  };

  const fetchZonesData = async () => {
    try {
      const collectData = {
        "orderby": "",
        "pageNo": 0,
        "pageSize": 0,
        "intnotnullvalue1": 0,
        "userId": "",
      
        "str1": "",
        "str2": "",
        "str3": "",
        "str4": "",
        "str5": "",
        "intvalue1": 0,
        "intvalue2": 0,
        "intvalue3": 0,
        "intvalue4": 0,
        "intnotnullvalue2": 0,
        "intnotnullvalue3": 0,
        "date1": "2024-11-08T06:41:55.008Z",
        "date2": "2024-11-08T06:41:55.008Z",
        "date3": "2024-11-08T06:41:55.008Z",
        "date4": "2024-11-08T06:41:55.008Z",
        "dec1": 0,
        "dec2": 0,
        "dec3": 0,
        "dec4": 0,
        "flag": true,
        "data": "",
        "success": true,
        "error": "",
        "selectPerindex": 0,
        "show": true
      };
      const response = await api.post(`Comm/GetAllEmailSetting`, collectData);
      const data = response.data.data;
      // console.log("🚀 ~ fetchZonesData ~ response.data.data:", response.data.data)
      const zonesWithIds = data.map((zone: any, index: any) => ({
        ...zone,
        serialNo: index + 1,
        id: zone.id,
      }));
      setZones(zonesWithIds);
      setIsLoading(false);

      if (data.length > 0) {
        const columns: GridColDef[] = [
          {
            field: "actions",
            // headerClassName: "MuiDataGrid-colCell",
            headerName: t("text.Action"),
            width: 150,

            renderCell: (params) => {
              return [
                <Stack
                  spacing={1}
                  direction="row"
                  sx={{ alignItems: "center", marginTop: "5px" }}
                >
                  {/* {permissionData?.isEdit ? ( */}
                  {/* <EditIcon
                    style={{
                      fontSize: "20px",
                      color: "blue",
                      cursor: "pointer",
                    }}
                    className="cursor-pointer"
                    onClick={() => routeChangeEdit(params.row)}
                  /> */}
                  {/* ) : (
                    ""
                  )}
                  {permissionData?.isDel ? ( */}
                  {/* <DeleteIcon
                    style={{
                      fontSize: "20px",
                      color: "red",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      handledeleteClick(params.row.id);
                    }}
                  /> */}
                  {/* ) : (
                    ""
                  )} */}
                  <Switch
                    checked={Boolean(params.row.isActive)}
                    style={{
                      color: params.row.isActive ? "green" : "#FE0000",
                    }}
                    onChange={(value: any) =>
                      handleSwitchChange(value, params.row)
                    }
                    inputProps={{
                      "aria-label": "Toggle Switch",
                    }}
                  />
                </Stack>,
              ];
            },
          },

          {
                        field: "serialNo",
                        headerName: t("text.SrNo"),
                        flex: 1,
                        // headerClassName: "MuiDataGrid-colCell",
                      },
                      {
                        field: "name",
                        headerName: t("text.name"),
                        flex: 1,
                        // headerClassName: "MuiDataGrid-colCell",
                      },
                      {
                        field: "email",
                        headerName: t("text.email12"),
                        flex: 1,
                        // headerClassName: "MuiDataGrid-colCell",
                      },
          {
            field: "isActive",
            headerName: t("text.Status"),
            flex: 1,
            headerClassName: "MuiDataGrid-colCell",
            renderCell: (params) => [
              <Stack direction="row" spacing={1}>
                {params.row.isActive ? (
                  <Chip
                    label={t("text.Active")}
                    color="success"
                    style={{ fontSize: "0.875rem" }}

                  />
                ) : (
                  <Chip
                    label={t("text.InActive")}
                    color="error"
                    style={{ fontSize: "0.875rem" }}

                  />
                )}
              </Stack>,
            ],
          },
        ];
        setColumns(columns as any);
      }
    } catch (error) {
      // console.error("Error fetching data:", error);
    }
  };

  const adjustedColumns = columns.map((column: any) => ({
    ...column,
  }));

  const validationSchema = Yup.object({
    name: Yup.string().test(
      "required",
      t("text.reqname"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),
  });

  const requiredFields = ["name"];

  const formik = useFormik({
    initialValues: {
     "id": 0,
  "name": "",
  "email": "",
  "password": "",
  "host": "",
  "port": 0,
  "isTls": true,
  "isSSl": true,
  "isActive": true,
  "srno": 0
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      values.id = editId;

      // console.log("before submitting value check", values);
      const response = await api.post(`Comm/UpsertEmailSetting`, values);
      if (response.data.isSuccess) {
        formik.setFieldValue("name", "");
        formik.setFieldValue("email", "");
        fetchZonesData();
        toast.success(response.data.message);
        setEditId(-1);
      } else {
        toast.error(response.data.message);
      }
    },
  });

  const handleSubmitWrapper = async() => {
    await formik.handleSubmit();
  };

  return (
    <>
      <Card
        style={{
          width: "100%",
          backgroundColor: "lightgreen",
          border: "0.03125rem solid #2B4593",
          marginTop: "6vh",
        }}
      >
        <Paper
          sx={{
            width: "100%",
            overflow: "hidden",
          }}
          style={{ padding: "0.625rem" }} 

        >
          <ConfirmDialog />

          <Grid item xs={12} container spacing={1}>
            <Grid item lg={10} md={10} xs={12}>
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                sx={{ padding: "1.25rem" }} 
                 align="left"
              >
                {t("text.Emailsettingmaster")}
              </Typography>
            </Grid>

            <Grid item lg={2} md={2} xs={12} marginTop={2}>
              <select
                className="language-dropdown"
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
              >
                {Languages.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </Grid>
          </Grid>

          <Divider />

          <Box height={10} />
          

          {isLoading ? (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <CircularProgress />
            </div>
          ) : (
            <DataGrids
              isLoading={isLoading}
              rows={zones}
              columns={adjustedColumns}
              pageSizeOptions={[5, 10, 25, 50, 100]}
              initialPageSize={5}
            />
          )}
        </Paper>
      </Card>
      <ToastApp />
    </>
  );
};
