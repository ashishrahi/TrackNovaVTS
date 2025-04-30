import * as React from "react";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import {
  Autocomplete,
  Box,
  Button,
  Container,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import api from "../../../utils/Url";
import { useLocation } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { DataGrid, GridColDef, GridToolbar } from "@mui/x-data-grid";
import { toast } from "react-toastify";
import ToastApp from "../../../ToastApp";
import { getISTDate } from "../../../utils/Constant";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CustomDataGrid from "../../../utils/CustomDatagrid";
import CustomLabel from "../../../CustomLable";
import ButtonWithLoader from "../../../utils/ButtonWithLoader";
import Languages from "../../../Languages";
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../../TranslateTextField";
import DataGrids from "../../../utils/Datagrids";
import Papa from 'papaparse'
import UploadFileIcon from '@mui/icons-material/UploadFile';
import UploadCSVButton from "../../../components/UI/UploadCSVButton";

interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

export default function FileMaster() {
  const { i18n, t } = useTranslation();
  const { defaultValuestime } = getISTDate();
  const [columns, setColumns] = useState<any>([]);
  const [rows, setRows] = useState<any>([]);
  const [editId, setEditId] = useState<any>(-1);
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [option, setOption] = useState([
    { value: "-1", label: t("text.SelectStateName") },
  ]);
  const [permissionData, setPermissionData] = useState<MenuPermission>({
    isAdd: false,
    isEdit: false,
    isPrint: false,
    isDel: false,
  });


  // console.log('location',location);
  // const [lang, setLang] = useState<Language>("en");

  useEffect(() => {
    // const dataString = localStorage.getItem("userdata");
    // if (dataString) {
    //   const data = JSON.parse(dataString);
    //   if (data && data.length > 0) {
    //     const userPermissionData = data[0]?.userPermission;
    //     if (userPermissionData && userPermissionData.length > 0) {
    //       const menudata = userPermissionData[0]?.parentMenu;
    //       for (let index = 0; index < menudata.length; index++) {
    //         const childMenudata = menudata[index]?.childMenu;
    //         const pathrow = childMenudata.find(
    //           (x: any) => x.path === location.pathname
    //         );
    //         console.log("data", pathrow);
    //         if (pathrow) {
    //           setPermissionData(pathrow);
    //         }
    //       }
    //     }
    //   }
    // }
    getList();
    getStateZone();
  }, [isLoading, location.pathname]);

  const getStateZone = () => {
    const collectData = {
      stateId: -1,
      countryId: -1,
    };
    api.post(`State/GetStateMaster`, collectData).then((res) => {
      const arr = [];
      for (let index = 0; index < res?.data?.data?.length; index++) {
        arr.push({
          label: res.data.data[index]["stateName"],
          value: res.data.data[index]["stateId"],
        });
      }
      setOption(arr);
    });
  };

  let delete_id = "";

  const accept = () => {
    const collectData = {
      cityId: delete_id,
    };
    // console.log("collectData " + JSON.stringify(collectData));
    api
      .delete(`M10_District/DeleteDistrict`, { data: collectData })
      .then((response) => {
        if (response?.data?.isSuccess) {
          toast.success(response?.data?.mesg);
          getList();
        } else {
          toast.error(response?.data?.mesg);
        }
      });
  };

  const reject = () => {
    toast.warn("Rejected: You have rejected", { autoClose: 3000 });
  };

// Define the expected headers
const expectedHeaders = ['State Name', 'District Name']; // Adjust as per your CSV structure

// Function to handle the CSV file upload
const handleCSVUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
  // Initialization of files
  const file = event.target.files?.[0];
  
  // If file is not found, exit the function
  if (!file) return;
  
  // Pass file as parameter to PapaParse library
  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: function (results: Papa.ParseResult<any>) {
      // Validate the headers before processing the data
      const headers = Object.keys(results.data[0]);
      const isValid = validateHeaders(headers);

      // If headers don't match, show an error and stop the process
      if (!isValid) {
        toast.error("CSV Column do not match the downloaded format.");
        return;
      }

      // Proceed with uploading the data if headers are valid
      uploadCSVData(results.data);
    },
  });
};

// Header validation function
const validateHeaders = (headers: string[]) => {
  // Check if all expected headers are present in the CSV
  return expectedHeaders.every(header => headers.includes(header));
};

// Function to upload CSV data
const uploadCSVData = async (data: any[]) => {
  try {
    // Format the data based on CSV content
    const formattedData = data.map(row => ({
      stateName: row['State Name'],
      cityName: row['District Name'],
      createdBy: "", // or logged-in user
      updatedBy: "",
      createdOn: defaultValuestime,
      updatedOn: defaultValuestime,
    }));
    
    console.log('formattedData:', formattedData);

    // Post the formatted data to the server
    const response = await api.post("M10_District/ImportCities", formattedData);

    // Handle the server response
    if (response?.data?.isSuccess) {
      toast.success(response.data.mesg);
      getList();  // Call function to refresh the list
    } else {
      toast.error(response.data.mesg);
    }
  } catch (err) {
    console.error("Upload failed", err);
    toast.error("Something went wrong while uploading CSV.");
  }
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

  const getList = () => {
    const collectData = {
      cityId: -1,
      stateId: -1,
    };
    try {
      api.post(`M10_District/GetDistrictMaster`, collectData).then((res) => {
        // console.log("result" + JSON.stringify(res.data.data));
        const data = res?.data?.data;
        const arr = data.map((item: any, index: any) => ({
          ...item,
          serialNo: index + 1,
          id: item.cityId,
        }));
        setRows(arr);
        setIsLoading(false);
        if (data.length > 0) {
          const columns: GridColDef[] = [
            {
              field: "actions",
              headerClassName: "MuiDataGrid-colCell",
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
                    )} */}
                    {/* {permissionData?.isDel ? ( */}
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
                  </Stack>,
                ];
              },
            },

            {
              field: "serialNo",
              headerName: t("text.SrNo"),
              flex: 1,
              headerClassName: "MuiDataGrid-colCell",
            },
            {
              field: "stateName",
              headerName: t("text.StateName"),
              flex: 1,
              headerClassName: "MuiDataGrid-colCell",
            },
            {
              field: "cityName",
              headerName: t("text.DistrictName"),
              flex: 1,
              headerClassName: "MuiDataGrid-colCell",
            },
          ];
          setColumns(columns as any);
        }
      });
      // setIsLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      // setIsLoading(false);
    }
  };

  const validationSchema = Yup.object({
    stateId: Yup.string().test(
      "required",
      "Select State Is Required",
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),
  });

  const [toaster, setToaster] = useState(false);

  const formik = useFormik({
    initialValues: {
      cityId: -1,
      cityName: "",
      stateId: "",
      createdOn: defaultValuestime,
      updatedOn: defaultValuestime,
      createdBy: "-1",
      updatedBy: "-1",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      values.cityId = editId;
      // console.log("check", values);

      const response = await api.post(
        `M10_District/AddUpdateDistrictMaster`,
        values
      );
      if (response?.data?.isSuccess) {
        setToaster(false);
        toast.success(response?.data?.mesg);
        formik.resetForm();
        getList();
        setEditId(-1);
      } else {
        setToaster(true);
        toast.error(response?.data?.mesg);
      }
    },
  });

  const requiredFields = ["stateId"];

  const routeChangeEdit = (row: any) => {
    formik.setFieldValue("stateId", row.stateId);
    formik.setFieldValue("cityName", row.cityName);

    setEditId(row.id);
  };

  const handleSubmitWrapper = async () => {
    await formik.handleSubmit();
  };

  const handleConversionChange = (params: any, text: string) => {
    formik.setFieldValue(params, text);
  };

  return (
    <Container>
      <Box>
        <Grid item lg={6} sm={6} xs={12} sx={{ marginTop: "3vh" }}>
          <Card
            style={{
              width: "100%",
              height: "50%",
              backgroundColor: "#E9FDEE",
              border: ".5px solid #2B4593 ",
              marginTop: "5px",
            }}
          >
            <Paper
              sx={{
                width: "100%",
                overflow: "hidden",
              }}
              style={{ padding: "10px" }}
            >
              <ConfirmDialog />

              <Grid item xs={12} container spacing={2}>
                <Grid item lg={10} md={10} xs={12}>
                  <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{ padding: "20px" }}
                    align="left"
                  >
                    {t("text.DistrictMaster")}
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
                <Grid item xs={12} container spacing={3}>
                  <Grid xs={5} sm={5} item>
                    <Autocomplete
                      disablePortal
                      id="combo-box-demo"
                      options={option}
                      fullWidth
                      size="small"
                      onChange={(event, newValue) => {
                        // console.log(newValue?.value);
                        formik.setFieldValue("stateId", newValue?.value);
                        formik.setFieldTouched("stateId", true);
                        formik.setFieldTouched("stateId", false);
                      }}
                      value={
                        option.find(
                          (opt) => opt.value === formik.values.stateId
                        ) || null
                      }
                      // value={}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={
                            <CustomLabel
                              text={t("text.SelectStateName")}
                              required={requiredFields.includes("stateId")}
                            />
                          }
                          error={formik.touched.stateId && Boolean(formik.errors.stateId)}
                          helperText={formik.touched.stateId && formik.errors.stateId}
                        />
                      )}

                    />
                    {/* {formik.touched.stateId && formik.errors.stateId ? (
                    <div style={{ color: "red", margin: "5px" }}>
                      {formik.errors.stateId}
                    </div>
                  ) : null} */}
                  </Grid>

                  <Grid item xs={5} sm={5}>
                    <TranslateTextField
                      label={t("text.EnterDistrictName")}
                      value={formik.values.cityId ? formik.values.cityName : ""}
                      disabled={!formik.values.cityId}
                      onChangeText={(text: string) =>
                        handleConversionChange("cityName", text.charAt(0).toUpperCase() + text.slice(1))

                      }
                      required={true}
                      lang={"lang"}
                    />
                    {formik.touched.cityName && formik.errors.cityName ? (
                      <div style={{ color: "red", margin: "5px" }}>
                        {formik.errors.cityName}
                      </div>
                    ) : null}
                  </Grid>

                  <Grid item xs={2} sx={{ m: -1 }}>
                    {editId === -1 && (
                      // {editId === -1 && permissionData?.isAdd && (
                      <ButtonWithLoader
                        buttonText={t("text.save")}
                        onClickHandler={handleSubmitWrapper}
                        fullWidth={true}
                        disabled={!formik.values.cityName}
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
                <DataGrids
                  isLoading={isLoading}
                  rows={rows}
                  columns={columns}
                  pageSizeOptions={[5, 10, 25, 50, 100]}
                  initialPageSize={5}
                />
              )}
            </Paper>
          </Card>
        </Grid>
        <ToastApp />

      </Box>
    </Container>
  );
}
