import * as React from "react";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import { Box, Button, Container, Divider, Skeleton, Stack, TextField,Typography,} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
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
import DeleteIcon from "@mui/icons-material/Delete";
import { getISTDate } from "../../../utils/Constant";
import CustomDataGrid from "../../../utils/CustomDatagrid";
import CustomLabel from "../../../CustomLable";
import ButtonWithLoader from "../../../utils/ButtonWithLoader";
import Languages from "../../../Languages";
import { Language } from "react-transliterate";
import "react-transliterate/dist/index.css";
import TranslateTextField from "../../../TranslateTextField";
import DataGrids from "../../../utils/Datagrids";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import Papa from 'papaparse'
import UploadCSVButton from "../../../components/UI/UploadCSVButton";


interface MenuPermission {
  isAdd: boolean;
  isEdit: boolean;
  isPrint: boolean;
  isDel: boolean;
}

export default function CountryMaster() {
  const { i18n, t } = useTranslation();
  const { defaultValues, defaultValuestime } = getISTDate();

  const [columns, setColumns] = useState<any>([]);
  const [rows, setRows] = useState<any>([]);
  const [editId, setEditId] = useState<any>(-1);
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  // const [permissionData, setPermissionData] = useState<MenuPermission>({
  //   isAdd: false,
  //   isEdit: false,
  //   isPrint: false,
  //   isDel: false,
  // });

  const permissionData = useSelector((state: RootState) => state?.authSlice?.authUserData?.data?.permissions);

  // const [lang, setLang] = useState<Language>("en");

  // Function of Upload CSV File

  // Define the expected headers for validation
const expectedHeaders = ['Country Name', 'Country Code']; // Adjust as per your CSV structure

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
      countryName: row['Country Name'],
      countryCode: row['Country Code'],
      createdBy: "", // or logged-in user
      updatedBy: "",
      createdOn: defaultValuestime,
      updatedOn: defaultValuestime,
    }));
    
    console.log('formattedData:', formattedData);

    // Post the formatted data to the server
    const response = await api.post("Country/ImportCountries", formattedData);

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

    const handleCSVUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: function (results: Papa.ParseResult<any>) {
          console.log("Parsed CSV:", results.data);
          uploadCSVData(results.data);
        },
      });
    };








    getList();
  }, [isLoading]);

  let delete_id = "";
  const accept = () => {
    const collectData = {
      countryId: delete_id,
    };
    // console.log("collectData " + JSON.stringify(collectData));
    api
      .delete(`Country/DeleteCountryMaster`, { data: collectData })
      .then((response) => {
        if (response?.data?.isSuccess) {
          toast.success(response?.data?.mesg);
        } else {
          toast.error(response?.data?.mesg);
        }
        getList();
      });
  };

  // List of rejected Country

  const reject = () => {
    // toast.warn({summary: 'Rejected', detail: 'You have rejected', life: 3000 });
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

  // Get List of Countries

  const getList = () => {
    const collectData = {
      "countryId": -1
    };
    try {
      api
        .post(`Country/GetCountryMaster`, collectData)
        .then((res) => {
          console.log("result" + JSON.stringify(res.data.data));
          const data = res.data.data;
          const arr = data.map((item: any, index: any) => ({
            ...item,
            serialNo: index + 1,
            id: item.countryId,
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
                  console.log("Is Edit Allowed:", permissionData?.isEdit);
                  return [
                    <Stack
                      spacing={1}
                      direction="row"
                      sx={{ alignItems: "center", marginTop: "5px" }}
                    >
                      {permissionData?.isEdit ? (
                        <EditIcon
                          style={{
                            fontSize: "20px",
                            color: "blue",
                            cursor: "pointer",
                          }}
                          className="cursor-pointer"
                          onClick={() => routeChangeEdit(params.row)}
                        />
                      ) : (
                        ""
                      )}
                      {permissionData?.isDel ? (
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
                      ) : (
                        ""
                      )}
                    </Stack>,
                  ];
                },
              },

              {
                field: "serialNo",
                headerName: t("text.SrNo"),
                flex: 1,
                headerClassName: "MuiDataGrid-colCell",
                renderCell: (params) =>
                  isLoading ? <Skeleton width="50%" /> : params.value,
              },
              {
                field: "countryName",
                headerName: t("text.CountryName"),
                flex: 1,
                headerClassName: "MuiDataGrid-colCell",
              },
              {
                field: "countryCode",
                headerName: t("text.CountryCode"),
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

  //validation of Object

  const validationSchema = Yup.object({
    countryName: Yup.string().test(
      "required",
      t("text.reqcountryName"),
      function (value: any) {
        return value && value.trim() !== "";
      }
    ),
  });

  const [toaster, setToaster] = useState(false);

  const formik = useFormik({
    initialValues: {
      countryId: -1,
      countryName: "",
      countryCode: "",
      createdBy: "",
      updatedBy: "",
      createdOn: defaultValuestime,
      updatedOn: defaultValuestime
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        values.countryId = editId;
    
        const response = await api.post(`Country/AddUpdateCountryMaster`, values);
    
        if (response?.data?.isSuccess) {
          setToaster(false);
          toast.success(response?.data?.mesg);
          formik.resetForm();
          getList();
          setEditId(-1);
        } else {
          setToaster(true);
          toast.error(response.data.mesg);
        }
      } catch (error) {
        setToaster(true);
        toast.error("Something went wrong while saving the country details.");
        console.error("Submit error:", error);
      }
    }
    
  });

  const requiredFields = ["countryName"];

  const routeChangeEdit = (row: any) => {
    formik.setFieldValue("countryName", row.countryName);
    formik.setFieldValue("countryCode", row.countryCode);
    setEditId(row.id);
  };

  const handleSubmitWrapper = async () => {
    await formik.handleSubmit();
  };

  const handleConversionChange = (params: any, text: string) => {
    formik.setFieldValue(params, text);
  };


  return (
    <Container maxWidth="lg" >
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
                  {t("text.CountryMaster")}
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
                <Grid item xs={5}>
                  <TranslateTextField
                    label={t("text.EnterCountryName")}
                    value={formik.values.countryName}
                    onChangeText={(text: string) => handleConversionChange('countryName', text)}
                    InputLabelProps={{
                      shrink: !!formik.values.countryName || undefined, // floats only if there's text
                    }}
                    
                    required={true}
                    lang={"lang"}
                    error={formik.touched.countryName && Boolean(formik.errors.countryName)}
                    helperText={formik.touched.countryName && formik.errors.countryName}


                  />
                </Grid>
                <Grid item xs={5}>
                  <TextField
                    label={<CustomLabel text={t("text.EnterCountryCode")} />}
                    value={formik.values.countryName ? formik.values.countryCode : ""}
                    disabled={!formik.values.countryName}
                    placeholder={t("text.EnterCountryCode")}
                    size="small"
                    fullWidth
                    name="countryCode"
                    id="countryCode"
                    style={{ backgroundColor: "white" }}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                </Grid>
                <Grid item xs={2} sx={{ m: -1 }}>
                  {editId === -1 && (
                    // {editId === -1 && permissionData?.isAdd && (
                    <ButtonWithLoader
                      buttonText={t("text.save")}
                      onClickHandler={handleSubmitWrapper}
                      fullWidth={true}
                      disabled={!formik.values.countryCode}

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
            {/* </Grid> */}
            <Typography
              variant="h6"
              component="div"
              sx={{ flexGrow: 1 }}
            ></Typography>
            {/* </Stack> */}
            {/* Upload CSV file */}

            <DataGrids
              isLoading={isLoading}
              rows={rows}
              columns={columns}
              pageSizeOptions={[5, 10, 25, 50, 100]}
              initialPageSize={5}
            />
          </Paper>
        </Card>
      </Grid>
      <ToastApp />
    </Container>
  );
}
