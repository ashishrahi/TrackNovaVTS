import React, { useEffect, useState } from "react";
import { GridColDef } from "@mui/x-data-grid";
import api from "../../../utils/Url";
import Card from "@mui/material/Card";
import UploadCSVButton from '../../../components/UI/UploadCSVButton'
import {
  Box,
  Divider,
  Stack,
  Grid,
  Typography,
  Input,
  TextField,
  Container,
  Button,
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
import { Opacity } from "@mui/icons-material";
import Papa from 'papaparse'
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { getISTDate } from "../../../utils/Constant";

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

export default function Unitmaster() {
  const Userid = getId();
  const [editId, setEditId] = useState(-1);
  const [zones, setZones] = useState([]);
  const [columns, setColumns] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();
  // const [lang, setLang] = useState<Language>;
    const { defaultValuestime } = getISTDate();
  
  const [permissionData, setPermissionData] = useState<MenuPermission>({
    isAdd: false,
    isEdit: false,
    isPrint: false,
    isDel: false,
  });


  const { t } = useTranslation();

  useEffect(() => {
    // 
    fetchZonesData();
  }, []);
  //   }, [isLoading]);

  const handleConversionChange = (params: any, text: string) => {
    formik.setFieldValue(params, text);
  };

  const handleSwitchChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    value: any
  ) => {
    const collectData = {
      unitId: value.unitId,
      unitName: value.unitName,
      unitShortname: value.unitShortname,
      isActive: event.target.checked,
      createdBy: "",
      updatedBy: Userid,
      createdOn: new Date().toISOString(),
      updatedOn: new Date().toISOString(),
    };
    console.log("collect Data addUpdate", collectData)
    api.post(`UnitMaster/AddUpdateUnitMaster`, collectData).then((response) => {
      if (response.data.isSuccess) {
        toast.success(response.data.mesg);
        fetchZonesData();
      } else {
        toast.error(response.data.mesg);
      }
    });
  };

  //Upload CSV File
    // Function to handle the CSV file upload
const handleCSVUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
  // Initialization of files
  const file = event.target.files?.[0];
  
  // If file is not found, exit the function
  if (!file) return;
  
  // Parse file using PapaParse library
  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: function (results: Papa.ParseResult<any>) {
      // Validate the CSV data before uploading
      const isValid = validateCSVData(results.data);

      if (!isValid) {
        toast.error("CSV data is invalid. Please ensure the correct format.");
        return;
      }

      // If validation passes, upload the formatted data
      uploadCSVData(results.data);
    },
  });
};

// Function to validate CSV data (optional but recommended)
const validateCSVData = (data: any[]) => {
  // Ensure that each row has the required fields and is not empty
  return data.every(row => row['Unit Name'] && row['Unit Short Name']);
};

// Function to upload CSV data
const uploadCSVData = async (data: any[]) => {
  try {
    // Format the data with additional fields for tracking
    const formattedData = data.map(row => ({
      unitName: row['Unit Name'],
      unitShortname: row['Unit Short Name'],
      createdBy: "", // or get the logged-in user info here
      updatedBy: "",
      createdOn: defaultValuestime,
      updatedOn: defaultValuestime,
    }));

    console.log('Formatted Data:', formattedData);

    // Post the formatted data to the backend
    const response = await api.post("UnitMaster/ImportUnits", formattedData);

    // Handle the server response
    if (response?.data?.isSuccess) {
      toast.success(response.data.mesg);
      fetchZonesData();  // Call to refresh the zones data
    } else {
      toast.error(response.data.mesg);  // Error message from server
    }
  } catch (err) {
    // Catch and log errors, then notify the user
    console.error("Upload failed", err);
    toast.error("Something went wrong while uploading the CSV.");
  }
};


  const routeChangeEdit = (row: any) => {
    formik.setFieldValue("unitId", row.unitId);
    formik.setFieldValue("unitName", row.unitName);
    formik.setFieldValue("unitShortname", row.unitShortname);
    formik.setFieldValue("isActive", row.isActive);
    setEditId(row.id);
  };


  let delete_id = "";

  const accept = () => {
    const collectData = {
      unitId: delete_id
    };

    console.log("collectData " + JSON.stringify(collectData));
    api
      .delete(`UnitMaster/DeleteUnitMaster`, { data: collectData })
      .then((response) => {
        if (response.data.isSuccess) {
          toast.success(response.data.mesg);
        } else {
          toast.error(response.data.mesg);
        }
        fetchZonesData();
      });
  };

  const reject = () => {
    toast.warn("Rejected: You have rejected", { autoClose: 3000 });
  };

  const handledeleteClick = (del_id: any) => {
    delete_id = del_id;
    confirmDialog({
      message: "Do you want to delete this record ?",
      header: "Delete Confirmation",
      icon: "pi pi-info-circle",
      acceptClassName: "p=-button-danger",
      accept,
      reject,
    });
  };

  const fetchZonesData = async () => {
    try {
      const collectData = {
        unitId: -1
      };
      const response = await api.post(`UnitMaster/GetUnitMaster`, collectData);
      const data = response.data.data;
      console.log("🚀 ~ fetchZonesData ~ response.data.data:", response.data.data)
      const zonesWithIds = data.map((zone: any, index: any) => ({
        ...zone,
        serialNo: index + 1,
        id: zone.unitId,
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
                  <EditIcon
                    style={{
                      fontSize: "20px",
                      color: "blue",
                      cursor: "pointer",
                    }}
                    className="cursor-pointer"
                    onClick={() => routeChangeEdit(params.row)}
                  />
                  {/* ) : (
                    ""
                  )}
                  {permissionData?.isDel ? ( */}
                  <DeleteIcon
                    style={{
                      fontSize: "20px",
                      color: "red",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      handledeleteClick(params.row.id);
                    }}
                  />
                  {/* ) : (
                    ""
                  )} */}
                  {/* <Switch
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
                  /> */}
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
            field: "unitName",
            headerName: t("text.unitName"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          {
            field: "unitShortname",
            headerName: t("text.unitShortname"),
            flex: 1,
            // headerClassName: "MuiDataGrid-colCell",
          },
          //   {
          //     field: "isActive",
          //     headerName: t("text.Status"),
          //     flex: 1,
          //     headerClassName: "MuiDataGrid-colCell",
          //     renderCell: (params) => [
          //       <Stack direction="row" spacing={1}>
          //         {params.row.isActive ? (
          //           <Chip
          //             label={t("text.Active")}
          //             color="success"
          //             style={{ fontSize: "14px" }}
          //           />
          //         ) : (
          //           <Chip
          //             label={t("text.InActive")}
          //             color="error"
          //             style={{ fontSize: "14px" }}
          //           />
          //         )}
          //       </Stack>,
          //     ],
          //   },
        ];
        setColumns(columns as any);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const adjustedColumns = columns.map((column: any) => ({
    ...column,
  }));

  const validationSchema = Yup.object({
    unitName: Yup.string().required("require unit name"),
  });



  const requiredFields = ["unitName"];

  const formik = useFormik({
    initialValues: {
      unitId: -1,
      unitName: "",
      unitShortname: "",
      createdBy: "",
      updatedBy: "",
      createdOn: new Date().toISOString(),
      updatedOn: new Date().toISOString(),
    },

    validationSchema: validationSchema,
    onSubmit: async (values) => {
      const response = await api.post("UnitMaster/AddUpdateUnitMaster", values);
      if (response?.data?.isSuccess === true) {
        formik.resetForm();
        fetchZonesData();
        toast.success(response?.data?.mesg);
        setEditId(-1);
      } else {
        toast.error(response.data.mesg);
      }
    },
  });



  const handleSubmitWrapper = async () => {
    await formik.handleSubmit();
  };

  return (
    <Container>
      <Card
        style={{
          width: "100%",
          backgroundColor: "lightgreen",
          border: ".5px solid #2B4593",
          marginTop: "3vh",
        }}
      >
        <Paper
          sx={{
            width: "100%",
            overflow: "hidden",
            // backgroundColor:"lightseagreen"
          }}
          style={{ padding: "10px" }}
        >
          <ConfirmDialog />

          <Grid item xs={12} container spacing={1}>
            <Grid item lg={10} md={10} xs={12}>
              <Typography
                gutterBottom
                variant="h5"
                component="div"
                sx={{ padding: "20px" }}
                align="left"
              >
                {t("text.UnitMaster")}
              </Typography>
            </Grid>

            <Grid item lg={2} md={2} xs={12} marginTop={2}>
              <select
                className="language-dropdown"
              // value={lang}
              // onChange={(e) => setLang(e.target.value as Language)}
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
          <form onSubmit={formik.handleSubmit}>
            <Grid item xs={12} container spacing={2}>
              <Grid xs={12} sm={5} lg={5} item>
                <TranslateTextField
                  label={t("text.enterunitName")}
                  value={formik.values.unitName}
                  onChangeText={(text: string) => handleConversionChange('unitName', text)}
                  required={true}
                  lang={""}
                />
                {formik.touched.unitName && formik.errors.unitName ? (
                  <div style={{ color: "red", margin: "5px" }}>
                    {formik.errors.unitName}
                  </div>
                ) : null}
              </Grid>

              <Grid item xs={12} sm={5} lg={5}>
                <TextField
                  label={
                    <CustomLabel
                      text={t("text.enterunitShortname")}
                      required={false}
                    />
                  }
                  variant="outlined"
                  fullWidth
                  size="small"
                  name="unitShortname"
                  id="unitShortname"
                  value={formik.values.unitName ? formik.values.unitShortname : ""}
                  disabled={!formik.values.unitName}
                  placeholder={t("text.enterunitShortname")}
                  onChange={formik.handleChange}
                />
              </Grid>

              <Grid item xs={2} sx={{ m: -1 }}>
                {editId === -1 && (
                  // {editId === -1 && permissionData?.isAdd && (
                  <ButtonWithLoader
                    buttonText={t("text.save")}
                    onClickHandler={handleSubmitWrapper}
                    disabled={!formik.values.unitShortname}
                    fullWidth={true}
                  // sx={{Opacity : !formik.values.unitShortname ? 0.5 : 1}}
                  />
                )}

                {editId !== -1 && (
                  <ButtonWithLoader
                    buttonText={t("text.update")}
                    onClickHandler={handleSubmitWrapper}
                    fullWidth={true}
                  />
                )}
              </Grid>
            </Grid>
          </form>

          <Grid item xs={12} md={4}>
          <UploadCSVButton onUpload={handleCSVUpload} />
          </Grid>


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
            <CustomDataGrid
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
    </Container>
  );
};